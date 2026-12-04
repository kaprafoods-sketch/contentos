---
name: bar-race
description: An animated bar chart race built from real data over time. USE WHEN the user types /bar-race or asks how rankings changed over the years.
---
# bar-race
Input: a topic and a year range, e.g. "Most populous countries in Africa, 1950 → 2025".
1. Get real data from a reliable source (UN World Population Prospects, Our World in Data, World Bank). Write the source at the bottom. Check the numbers.
2. Keep the top 8–10. Interpolate smoothly between years and animate rank changes (bars slide past each other, never jump).
3. 1080x1920, 60fps, ~10s. Light cream background, title on top, round flag or icon next to each name, value labels at the bar ends, the leader in the accent color (orange).
4. A huge year counter in the bottom right ticks through the years.
5. Add 1–2 milestone labels when something notable happens (e.g. "Ethiopia passes Egypt"), with the year taken from the data.
6. Hold the final year with a slight bar shimmer so it stays alive. Render to out/bar-race.mp4.
