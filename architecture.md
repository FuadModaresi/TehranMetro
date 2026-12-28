# Architecture and design

## Visual direction selected

**Modern transit console**: deep navy canvas, precise high-contrast route colors and tightly structured navigation panels.

- Movement: contemporary wayfinding signage, not a generic travel landing page.
- Principles: legibility first; every route statement traceable to data; high contrast; controls sized for walking use.
- Palette: midnight blue and cool slate frame the seven original line colors; a restrained mint accent signals actions, never another route line.
- Layout: compact app shell, persistent route form, map/result workspace; mobile becomes a single-column flow with bottom navigation.
- Signature: seven-color route key, linked station dots, crisp dashed walk segments.
- Interaction: reversible route fields, visible selected route, keyboard-friendly search and explicit GPS permission.
- Motion: short fades and selection transitions only; honor reduced-motion.
- Typography: system sans with fallback coverage for Persian, large numeric time, readable bilingual labels.
- Brand: a calm, dependable local transit companion; clear, grounded, welcoming.

## Technical structure

- Vite, React 19, TypeScript and Tailwind 4 starter; static-only, no account/backend/database.
- `client/src/data/` contains the imported normalized ODbL Tehran dataset and provenance metadata.
- `client/src/lib/metro.ts` normalizes Persian/Arabic variants, builds a line-platform graph, applies transfer edges at shared station IDs, validates topology, and performs deterministic shortest path search. Estimated per-stop and interchange penalties are configurable assumptions, not operator schedules.
- UI consumes that graph for station search, direct routing, station-coordinate proximity and schematic view. Search is deliberately station-first; no geocoder provider is configured.
- Geographic map is an original SVG plotting verified longitude/latitude in a local projection, never the schematic map. Proximity uses haversine distance and is explicitly labelled straight-line.
- A service worker precaches app shell and local transit data for offline station-to-station use; network tiles, geocoding and service alerts are not offline.

## Data provenance and limitations

Source: Metto normalized Tehran dataset, upstream `mostafa-kheibary/tehran-metro-data`, ODbL-1.0, pinned upstream commit `bcf474e17f29a53684bd02229e73bcaa06c4f37`; normalized metadata version `2026.10.22`, generated 2026-09-11. 151 stations, seven lines, nine routes, 163 segments. This is a maintained baseline, not a guarantee of current operations. The project includes attribution/license notice. Transfer walking durations, entrances, live operations and schedules are absent/not verified and are not presented as facts.

User-supplied schematic `Tehran_metro_2026.jpg` is included as a viewing asset only; it is not licensed or used as geographical data.

Additional photo asset considered from Wikimedia was unnecessary; avoid a decorative stock image in the navigation UI.
