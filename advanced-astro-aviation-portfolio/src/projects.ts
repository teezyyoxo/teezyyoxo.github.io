export const projects = [
  {
    name: 'Flight Sim Overlay',
    repo: 'flight-sim-overlay',
    tags: ['Python', 'Flask', 'SimConnect'],
    summary: 'This OBS overlay turns Microsoft Flight Simulator data into an instrument strip for streams. It matches live aircraft positions to a SimBrief route so viewers can follow the flight from gate to gate.',
    shots: [
      {
        file: 'cockpit.png',
        alt: 'An earlier overlay above a banked cockpit view in Microsoft Flight Simulator.',
        caption: 'The original in-sim strip put airspeed, heading and position along the top edge to keep the windshield clear.',
      },
      {
        file: 'studio.png',
        alt: 'Flight Sim Overlay settings with theme swatches, aircraft markers and a live preview.',
        caption: 'The v2.0.2 control center uses demo telemetry so streamers can test themes, markers and layouts before starting the simulator.',
      },
    ],
  },
  {
    name: 'TraceKit',
    repo: 'TraceKit',
    tags: ['iPadOS', 'PDF', 'OCR'],
    summary: 'My iOS fork of Thermetery Boardview puts a circuit board and its PDF schematic side by side. A technician can jump from a component to its wiring, record measurements and mark up the diagram with Apple Pencil.',
    shots: [
      {
        file: 'board.webp',
        alt: 'TraceKit on iPad showing a MacBook logic board with labeled components and an overview map.',
        caption: 'Search for a component, follow its connected pins and flip the board to inspect the opposite side.',
      },
      {
        file: 'schematic.webp',
        alt: 'The LED practice board beside a PDF schematic with the ground connection highlighted.',
        caption: 'Tap a label in the schematic to locate it on the board. TraceKit uses PDF text, on-device OCR and saved aliases to match references.',
      },
    ],
  },
  {
    name: 'HarsharkNGX',
    repo: 'HarsharkNGX',
    tags: ['SwiftUI', 'AppKit', 'macOS'],
    summary: 'When a web request fails, HarsharkNGX lets me trace it through a browser’s HTTP archive. I can compare timings across requests, search JSON responses and export a redacted summary from the same Mac app.',
    shots: [
      {
        file: 'waterfall.png',
        alt: 'HarsharkNGX sample capture with a timing waterfall and request and response panes in light and dark modes.',
        caption: 'The sample capture in v1.0.4 compares request durations in a waterfall. The repository screenshot shows the light and dark appearances side by side.',
      },
      {
        file: 'inspector.png',
        alt: 'HarsharkNGX response inspector with the 403 row selected and a formatted JSON body.',
        caption: 'Selecting the 403 response brings its body, headers and timing information into the inspector below the request list.',
      },
    ],
  },
  {
    name: 'ATC Manager 3',
    repo: 'atc-manager-redeux',
    tags: ['Preact', 'Docker', 'nginx'],
    summary: 'Players sequence arrivals and clear departures with text commands. My Redeux fork supports 81 aircraft types and lets players switch map views mid-session, save a shift locally or export a timelapse for review.',
    shots: [
      {
        file: 'radar.png',
        alt: 'An ATC Manager session over Los Angeles with radar tracks, fixes and five flight strips.',
        caption: 'A running session at Los Angeles International. The radar shows the aircraft in position while the flight strips separate arrivals from departures.',
      },
      {
        file: 'atc.png',
        alt: 'ATC Manager home screen with a live traffic preview, session setup, editors and training tools.',
        caption: 'The session launcher includes a live radar preview, tutorials, and tools for editing aircraft and operators.',
      },
    ],
  },
  {
    name: 'Salesforce Draft Guard',
    repo: 'salesforce-draft-guard',
    tags: ['Chrome', 'JavaScript', 'Manifest V3'],
    summary: 'A Salesforce refresh can wipe out a half-written reply. Draft Guard saves edits locally and restores them to the matching tab, record and composer, keeping new email text separate from the signature and quoted thread.',
    shots: [
      {
        file: 'protection.png',
        alt: 'Draft Guard’s dark settings screen with protected actions and field keywords.',
        caption: 'Choose which successful actions clear saved text and which field labels the extension should watch.',
      },
      {
        file: 'saved.png',
        alt: 'Draft Guard toolbar panel listing a saved case post and email draft with individual clear buttons.',
        caption: 'The toolbar shows saved drafts for review and lets the user clear a single draft or empty the cache.',
      },
    ],
  },
  {
    name: 'FreeDisplay',
    repo: 'FreeDisplay',
    tags: ['Swift', 'macOS', 'DDC/CI'],
    summary: 'My fork of huberdf’s FreeDisplay adds a redesigned menu bar panel and configurable brightness shortcuts. Keyboard controls can target one display, adjust both together or match the second monitor to the first.',
    shots: [
      {
        file: 'displays.png',
        alt: 'FreeDisplay menu with independent brightness sliders for two connected monitors.',
        caption: 'The v1.0.1 menu brings both monitors into one panel, alongside presets and display arrangement tools.',
      },
      {
        file: 'shortcuts.png',
        alt: 'FreeDisplay keyboard shortcut settings for the primary, secondary and paired displays.',
        caption: 'Separate shortcut groups let you change one display without disturbing the other or synchronize them with one key combination.',
      },
    ],
  },
] as const;
