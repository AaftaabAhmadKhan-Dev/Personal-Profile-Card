# Skill Vault

A responsive personal profile card with a theme toggle, copy-email action, and a browser-based admin editor.

## Run locally

Open `index.html` in a browser. Select **Admin** to edit the profile. The demo sign-in is configured in `admin.html`. Profile updates are saved to `profile.json` in this public repository so they appear across browsers. The admin page asks for a fine-grained GitHub token with Contents read and write access to this repository when publishing a change; it keeps the token in memory only for the save request.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes the static site when changes are pushed to the `main` branch. Enable GitHub Pages for the repository and set its source to **GitHub Actions**.

The email and password shown on the admin page are public demo credentials, not secure authentication. The GitHub token grants write access to this repository, so create a fine-grained token limited to this repository and its Contents permission. Profile data in `profile.json` is public. Do not save private information here.
