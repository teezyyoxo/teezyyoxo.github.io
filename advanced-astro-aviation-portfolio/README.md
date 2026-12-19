# Portfolio source

See the [repository README](../README.md) for setup, testing and deployment.

- `src/pages/index.astro` contains the navigation, featured projects, profile, and footer.
- `src/components/` contains the intro, project illustrations, icons, and lab.
- `src/layouts/Layout.astro` contains page metadata and the shared HTML shell.
- `public/styles.css` and `public/script.js` run directly in the browser. The instrument readings are simulated. The activity feed uses public GitHub events.
- `public/media/` contains original AI-generated WebP illustrations, the SVG mark, and Latin subsets of Inter and IBM Plex Mono with their licenses.

Use relative paths beginning with `./` for local HTML assets. The snapshot script rewrites these paths for the repository root. Avoid editing the generated root page directly.
