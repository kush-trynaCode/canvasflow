# CanvasFolio

A lightweight, responsive portfolio viewer and live editor built with React and custom CSS. It runs entirely in the browser, letting you browse a portfolio layout and update its content directly without touching code.

## Features

**Showcase**
- Clean home view presenting portfolio sections and structured project details
- Default sample portfolio data included out of the box

**Edit**
- Built-in browser-based editor for modifying portfolio content
- Live state updates reflected immediately across views

**Design**
- Custom CSS styling shared across the viewer and editor
- Minimal, uncluttered layout focused on readability

## Tech stack

React, Vite, JavaScript, vanilla CSS and local state management (`store.js`).

## Getting started

You need Node.js 18 or newer.

```bash
git clone [https://github.com/kush-trynaCode/canvasfolio.git](https://github.com/kush-trynaCode/canvasfolio.git)
cd canvasfolio
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build locally |

## Project structure

```text
canvasfolio/
├── index.html       # HTML entry point
├── package.json     # Dependencies and scripts
├── vite.config.js   # Vite configuration
└── src/
    ├── main.jsx     # App entry point
    ├── Home.jsx     # Main portfolio view
    ├── Editor.jsx   # Portfolio editing interface
    ├── portfolio.js # Default portfolio data
    ├── store.js     # State management
    └── app.css      # Application styles
```

## Deployment

**Vercel or Netlify:** import the repository, set the build command to `npm run build` and the output directory to `dist`.

**GitHub Pages:** set **Settings → Pages → Source** to **GitHub Actions**, then add `.github/workflows/deploy.yml`:

```yaml
name: Deploy
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - id: deployment
        uses: actions/deploy-pages@v4
```

## Data and storage

Portfolio content is initialized from `src/portfolio.js` and managed client-side through `src/store.js`. There is no backend server, database, or user account required.

## Limitations

- Runs purely client-side with no remote backend or database
- Changes do not automatically sync across different devices or browsers
- No built-in authentication or multi-user collaboration