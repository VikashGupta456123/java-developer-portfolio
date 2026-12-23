# Java Developer Portfolio

A responsive, editable static portfolio for Java developers. It works on desktop and mobile and can be hosted on GitHub Pages, Netlify, or Vercel.

## Customize

Edit `profile.js`:

- `name`, `initials`, `email`, and `intro`
- `github` and `linkedin` URLs (leave blank to hide)
- `skills`
- `projects`, including title, summary, description, type, and technologies

Do not add secrets or private keys to this static website.

## Preview

Open `index.html` with VS Code Live Server, or use any static web server. Opening through `file://` may not provide PWA/offline behavior; use HTTP/HTTPS for the full experience.

## Publish

### GitHub Pages

1. Create a GitHub repository and push these files.
2. Open repository **Settings > Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the main/master branch and root folder, then save.
5. Wait for GitHub Pages to provide the public URL.

### Netlify or Vercel

Import the repository and configure it as a static site with no build command. Set the publish/output directory to the repository root.
