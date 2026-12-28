# Tehran Metro Navigator

A bilingual, mobile-first Tehran Metro station router and map PWA. The route graph is real structured data; this is not a demo route list.

## Run locally

```bash
pnpm install
pnpm dev:static
```

The application is a static Vite/React build; no environment secrets or backend/database are required. Use `pnpm check`, `pnpm test`, and `pnpm build` before a release.

## Included functionality

- English/Persian station-name search with Arabic/Persian character normalization and RTL layout toggle.
- Deterministic shortest-path routing across the imported route graph, with line/station steps, interchange indicators, selectable fastest/fewest-changes/least-walking preferences, and approximate duration labels.
- Current-location permission and nearest-station ordering using station coordinates and Haversine straight-line distance.
- Geographic station-coordinate plot, full station directory, and zoomable supplied Tehran Metro 2026 schematic. The schematic is never used for geographic calculations.
- PWA manifest and local service worker that caches the app shell and transit data for offline station-to-station routing after the first online visit.

## Accuracy limits

Transit data is an attributed maintained baseline, not live operator data. The normalized dataset lists 151 stations, seven lines, nine routes, and 163 segments. Its metadata identifies version `2026.10.22`, generated 2026-09-11, from upstream commit `bcf474e17f29a53684bd02229e73bcaa06c4f37`. Check the operator's current notices before traveling.

Duration is a rough model (assumed per-stop ride/wait and interchange penalties); it is not a timetable. No live departures, operating hours, fares, verified interchange walk durations, station entrances, pedestrian routing, address geocoder, or live disruption feed are included. GPS-to-station distances are straight-line approximations. The geographic SVG plots station coordinates with connecting lines for context; it has no street tile basemap, and its connecting lines are not walking routes. Address/landmark lookups are not enabled in this release. Internet is needed for first-time loading and external map/geocoding/service information; routing from locally cached stations can work offline.

## Data provenance and licensing

Transit source: [Metto normalized Tehran dataset](https://github.com/aliinreallife/metto-data), itself importing [mostafa-kheibary/tehran-metro-data](https://github.com/mostafa-kheibary/tehran-metro-data). The Tehran dataset is under Open Data Commons Open Database License 1.0 (ODbL-1.0); see `client/src/data/ODBL-NOTICE.md` and `client/src/data/ATTRIBUTION-SOURCE.md`. The project pins the upstream revision identified in `client/src/data/meta.json`. If these data are modified or the database is shared, comply with ODbL attribution and share-alike obligations. The app source code and the transit database have separate licenses.

The user-provided `Tehran_metro_2026.jpg` is displayed as a network-map reference only. Its rights and terms were not independently established here; redistribute only with permission.

## Updating metro data

1. Review upstream provenance, license and commit in the Metto repository's `sources.json` and Tehran `meta.json`.
2. Obtain a specific reviewed dataset release/commit; do not fetch a moving branch at build time.
3. Replace `stations.json`, `lines.json`, `graph.json`, and `meta.json` under both `client/src/data/` (bundled app data) and `client/public/data/` (offline cache).
4. Re-run `pnpm test`, `pnpm check`, and `pnpm build`. Tests assert station/line counts, topology validity, English/Persian lookup, direct routes, interchanges and coordinate-based proximity.
5. Update this document and attribution if the source/version/license changes. Verify live station names and transfer topology against current authoritative data before making operational claims.

## Deployment

The project is configured for private Manus preview; publishing is separate. Vercel deployment uses the static output: a root [`vercel.json`](vercel.json) sets the build command to `pnpm build:static` and the output directory to `dist/public` (install uses `pnpm install --frozen-lockfile`). The Node version is constrained by the `engines` field in `package.json` (Vite 8 requires Node ≥ 20.19). Import the repository in Vercel (or run `vercel --prod`); no environment variables are required for the static build. The service worker and manifest are application-owned. Static deployment does not enable geocoding, pedestrian routing, live transit data or API keys.

## Structure

- `client/src/lib/metro.ts` — normalization, graph construction, routing, validation and geographic distance.
- `client/src/data/` — structured, versioned, ODbL data.
- `client/src/pages/Home.tsx` — route planner, map, station directory and travel guide.
- `client/public/sw.js` and `manifest.webmanifest` — install/offline application shell.
- `requirements.md` and `architecture.md` — product scope and architecture decisions.
