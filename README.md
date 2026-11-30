# Ponprathiba portfolio

Personal portfolio and writing site for Ponprathiba, deployed to GitHub Pages.

## Local development

```bash
npm install
npm run content:index
npm run dev
```

## Build

```bash
npm run build
```

## Content model

- Site settings: `public/content/site.json`
- Posts: `public/content/posts/*.json`
- Generated posts index: `public/content/posts/index.json`

Only posts with:
- `status: "published"`
- `publishDate` in the past

are shown publicly.

## Sveltia CMS setup

CMS is mounted at `/admin/`.

### 1) GitHub backend auth

Set `public/admin/config.yml` backend values:
- `repo`: already set to this repository
- `branch`: set to the publishing branch (`main` here)

For direct sign-in with a GitHub Personal Access Token, use a classic token (or fine-grained token) with write access to repository contents.

### 2) Save mode

- Use `publish_mode: simple` so CMS saves content directly to the configured branch.
- This avoids pull-request API calls that can fail with `Resource not accessible by personal access token` during text entry saves.

### 3) Writing posts

The Article field supports rich-text and Markdown modes in the same editor. Use the toolbar for formatting and images, switch to Markdown for source editing, and open the preview pane before publishing.

Markdown supports headings, links, quotes, lists, tables, inline code, code blocks, and images. Existing structured block posts remain compatible with the renderer.

## GitHub Pages deployment

Deployment workflow: `.github/workflows/deploy.yml`

In repository settings:
1. Go to **Pages**
2. Set source to **GitHub Actions**
3. Ensure default branch is `main`
