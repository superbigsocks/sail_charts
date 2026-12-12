# Sail Charts

A lightweight voyage planner between major coastal cities around the world, with a detailed chain of harbors from A Coruña and Portugal through the Strait of Gibraltar and along the Spanish, French and Italian coast to Salerno. Open the workspace with a local HTTP server:

```sh
python3 -m http.server 5173
```

Then visit http://localhost:5173. No build step or package installation is needed.

## Features

- Type-ahead city search with accent-insensitive suggestions and keyboard navigation.
- Interactive map, reversible routes and nautical-mile/time estimates.
- Cruising speed of 2–15 knots and daily sailing limits of 4–12 hours.
- Routes favor hopping between harbors over long open-water stretches when the detour is modest.
- Overnight stops at coastal cities, prioritizing the furthest available harbor within the daily limit.
- Explicit warnings when an individual leg exceeds that limit, with ocean crossings counted as days at sea.
- Saved voyages stored locally on the device, with reload and deletion.
- Responsive layout and keyboard-accessible controls.

Routes use a curated network of illustrative offshore waypoints and sea lanes (including the Suez, Panama and Kiel canals). Time estimates exclude weather, currents, approaches and rest time; sailing days are not an elapsed-time forecast. Ports are not guaranteed to offer overnight berths or suitable shelter. This is **not a navigation tool**: check official charts, forecasts, hazards and harbor access before sailing.

Leaflet, OpenStreetMap tiles and Google Fonts require internet access. Map-loading failures are surfaced while the itinerary remains usable. The app sends viewport tile requests to OpenStreetMap but does not transmit saved voyages. Follow the [OpenStreetMap tile usage policy](https://operations.osmfoundation.org/policies/tiles/) when deploying; use a suitable tile provider for high-traffic production use.

## Tests

Open http://localhost:5173/tests.html for focused route-planning tests. The tests have no external dependencies.
