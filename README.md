# Montel Gray’s portfolio

The Astro project in [advanced-astro-aviation-portfolio](advanced-astro-aviation-portfolio/) is the source of the site. Open the generated [index.html](index.html) for a quick preview without installing dependencies. Keep the public directory next to it in the same layout.

## Development

Use Node.js 22 and npm.

```sh
cd advanced-astro-aviation-portfolio
npm ci
npm run dev
```

Edit the [page](advanced-astro-aviation-portfolio/src/pages/index.astro), its components and the files in `public/`. Run `npm run snapshot` after changing the markup to refresh the root HTML. Commit the snapshot with the source changes. Run `npm test` to build and check links, anchors and local assets in both versions. Run `npm run preview` to serve the production build locally.

## GitHub Pages

For teezyyoxo.github.io, choose **GitHub Actions** under **Settings → Pages → Build and deployment**. The [workflow](.github/workflows/deploy.yml) builds the nested project on a push to main or a manual run. It publishes only the contents of `dist/`. The root HTML also works for branch-based hosting.

The site loads local images and fonts. Its only client-side API call reads public GitHub activity when the lab approaches the viewport. A profile link remains available if the request fails or JavaScript is disabled.
