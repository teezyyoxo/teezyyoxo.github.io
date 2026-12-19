# Portfolio source

See the [repository README](../README.md) for setup, testing and deployment.

- `src/pages/index.astro` contains the navigation, profile and footer. Edit `src/projects.ts` to change the featured projects, screenshots and captions.
- `src/components/` contains the intro, screenshot viewer, icons, and lab.
- `src/layouts/Layout.astro` contains page metadata and the shared HTML shell.
- `public/styles.css` and `public/script.js` run directly in the browser. The instrument readings are simulated. The activity feed uses public GitHub events.
- `public/media/` contains the AI-generated sunset hero, project screenshots, the SVG mark, and Latin subsets of Inter and IBM Plex Mono with their licenses.

Use relative paths beginning with `./` for local HTML assets. The snapshot script rewrites these paths for the repository root. Avoid editing the generated root page directly.

## Screenshot sources

The files under `public/media/projects/` are original captures or repository images. Each cover has a separate WebP thumbnail, up to 840 px wide. The full images load when opened. Match the thumbnail to the first screenshot’s base name with the suffix `-thumb.webp`.

| Project | Source |
| --- | --- |
| Flight Sim Overlay | [Earlier cockpit capture](https://github.com/teezyyoxo/flight-sim-overlay/blob/7b49b34/screenshots/demo_new_ui.png) and a local [v2.0.2](https://github.com/teezyyoxo/flight-sim-overlay/tree/7b49b34) settings capture with demo telemetry |
| TraceKit | [Boardview and schematic screenshots](https://github.com/teezyyoxo/TraceKit/tree/d021ad2/docs/images) from the iOS fork of [Thermetery Boardview](https://github.com/Thermetery-Technology-LLC/thermetery-boardview) |
| HarsharkNGX | [Overview and response inspector](https://github.com/teezyyoxo/HarsharkNGX/tree/main/native/HarsharkNGX/docs/screenshots) showing the native v1.0.4 sample capture |
| ATC Manager 3 | Local [Redeux build c17f957](https://github.com/teezyyoxo/atc-manager-redeux/tree/c17f957) with the KLAX radar and session launcher |
| Salesforce Draft Guard | [Dark settings and saved drafts](https://github.com/teezyyoxo/salesforce-draft-guard/tree/356ac9c/assets/screenshots) with example case data |
| FreeDisplay | [Menu panel and keyboard shortcuts](https://github.com/teezyyoxo/FreeDisplay/tree/main/docs/images) from the fork of [huberdf’s FreeDisplay](https://github.com/huberdf/FreeDisplay) |
