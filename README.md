# Skill Vault

A responsive personal profile card with a theme toggle, copy-email action, and a browser-based admin editor.

## Run locally

Open `index.html` in a browser. Select **Admin** to edit the profile. The Cloudflare Worker stores the profile in Cloudflare KV, so changes appear across browsers and devices. Admin saves do not request a GitHub token or a GitHub sign-in.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes the static site when changes are pushed to the `main` branch. Enable GitHub Pages for the repository and set its source to **GitHub Actions**.

The displayed email and password are public demo credentials. Anyone who can see them can publish profile changes. Profile data is public. Do not save private information here.

## Worker setup

Deploy `worker/index.js` with `wrangler.toml` to a Cloudflare Workers Free account. Create a KV namespace and put its ID in `wrangler.toml`, then set `api-config.js` to the deployed Worker URL before publishing the website. The Free plan has request limits; usage beyond its limits fails rather than automatically upgrading the account.
