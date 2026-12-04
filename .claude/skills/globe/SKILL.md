---
name: globe
description: A dotted 3D globe with glowing flight routes from one city. USE WHEN the user types /globe or asks to show routes, travel or connections on a world map.
---
# globe
Input: a departure city (+ optional list of destinations).
1. If no destinations are given, pick 6–10 real direct routes from that city's main airport. Use IATA codes and real coordinates.
2. Build the globe from dots: sample a lat/long grid, keep only points on land (use a land mask such as Natural Earth or the global-land-mask package), render with an orthographic projection.
3. 1080x1920, 60fps, ~8s. Deep navy background, blue atmosphere glow, dots in soft white/blue.
4. The globe rotates to center the departure city. Then great-circle arcs (lifted above the surface) draw out one by one in glowing orange, with a small light traveling along each arc and a pulse on arrival.
5. Header: "CITY / DEPARTURES", coordinates and "N ROUTES".
6. Keep the globe slowly rotating at the end. Render to out/globe.mp4.
