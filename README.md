# Skill Vault

A responsive personal profile card with a theme toggle, copy-email action, and a browser-based admin editor.

## Run locally

Open `index.html` in a browser. Select **Admin** to edit the profile. The demo sign-in is configured in `admin.html`; profile changes are saved in that browser's local storage.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes the static site when changes are pushed to the `main` branch. Enable GitHub Pages for the repository and set its source to **GitHub Actions**.

The admin sign-in is only a client-side demo and is not secure for a public site. Anyone can inspect or bypass static-page credentials. Do not put real credentials or private information in this site.
