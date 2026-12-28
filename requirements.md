# Product requirements

- Build a mobile-first tourist navigator for Tehran Metro, initially in English with English/Persian toggling and correct RTL rendering.
- Make actual station-to-station journeys from a structured, attributed station/line graph; no hardcoded example journeys or schematic pixel geography.
- Search stations by English/Persian names and aliases, select origin/destination, swap, reverse, choose route preference, and show intermediate stops, line color and transfer instructions.
- Use GPS only with browser permission; calculate geodesic straight-line proximity and label it as approximate, never as a walking route.
- Show a zoomable supplied 2026 schematic separately from a geographic station map based on verified coordinates. Clearly mark schematic and data freshness.
- Work offline for cached static app and metro data; never imply live arrivals or offline geocoding.
- No public deployment as part of this request. Deliver a private preview.

## Constraints

- Address/landmark geocoding and pedestrian routing providers are not configured. Unknown addresses are unavailable; GPS-to-station and station proximity are approximate straight-line distances. No entrances, service hours, or live disruptions are claimed.
- Route minutes are transparent estimates, not schedules; the source dataset contains topology, not timetable predictions.
