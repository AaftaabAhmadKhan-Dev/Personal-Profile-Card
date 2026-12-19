# Skill Vault

Responsive personal profile website with a light/dark toggle, copy-email button, and editable Admin page. The profile supports any number of technical skills and updates on the open main page within five seconds after saving.

## How it works

- `index.html` renders the public profile; `admin.html` edits profile details and skills.
- `worker/index.js` serves and saves the shared profile in Cloudflare KV, so updates are available across browsers and devices.
- `api-config.js` connects both pages to the Worker. GitHub Actions publishes the static site to GitHub Pages on pushes to `main`.

## Develop and deploy

Open `index.html` locally to preview the site. Deploy the Worker with Wrangler using `wrangler.toml`, then push site changes to `main` to publish through GitHub Pages.

The Admin credentials shown in the demo page are public, and saved profile data is public. Anyone with the demo credentials can edit the profile; do not store private information here.
