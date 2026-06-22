# Career Test SPA

Single-page React app for the Holland Code (RIASEC) career test.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages (GitHub Actions)

This repository already includes workflow config in `.github/workflows/deploy.yml`.

1. Push this project to GitHub (default branch: `main`).
2. In repository settings, open **Pages**.
3. Set **Source** to **GitHub Actions**.
4. Push to `main` (or run workflow manually) and GitHub will deploy automatically.

The Vite `base` path is set automatically in CI using `GITHUB_REPOSITORY`, so it works for project Pages URLs like:

`https://<username>.github.io/<repo-name>/`
