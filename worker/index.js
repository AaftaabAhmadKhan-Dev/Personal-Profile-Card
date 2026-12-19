const PROFILE_KEY = 'profile';

function cors(request, env) {
  if (request.headers.get('Origin') !== env.SITE_ORIGIN) return {};
  return {
    'Access-Control-Allow-Origin': env.SITE_ORIGIN,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const headers = cors(request, env);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });

    if (url.pathname === '/profile' && request.method === 'GET') {
      const profile = await env.PROFILE_KV.get(PROFILE_KEY, 'json');
      if (!profile) return json({ error: 'Profile has not been published yet.' }, 404, headers);
      return json(profile, 200, headers);
    }

    if (url.pathname === '/profile' && request.method === 'POST') {
      if (headers['Access-Control-Allow-Origin'] !== env.SITE_ORIGIN) return json({ error: 'Request origin is not allowed.' }, 403);
      let body;
      try { body = await request.json(); }
      catch { return json({ error: 'Request must contain valid JSON.' }, 400, headers); }
      if (body.email !== env.ADMIN_EMAIL || body.password !== env.ADMIN_PASSWORD) {
        return json({ error: 'Admin email or password is incorrect.' }, 401, headers);
      }
      const profile = body.profile;
      if (!profile || typeof profile !== 'object' || Array.isArray(profile) || !Array.isArray(profile.skills) || JSON.stringify(profile).length > 20000) {
        return json({ error: 'Profile data is invalid or too large.' }, 400, headers);
      }
      await env.PROFILE_KV.put(PROFILE_KEY, JSON.stringify(profile));
      return json({ ok: true }, 200, headers);
    }

    return new Response('Skill Vault API', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  },
};
