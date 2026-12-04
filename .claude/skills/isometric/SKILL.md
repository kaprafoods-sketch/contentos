---
name: isometric
description: An isometric 3D room or mini world that builds itself piece by piece. USE WHEN the user types /isometric or asks for an isometric scene, diorama or room that assembles itself.
---
# isometric
Input: a place, e.g. "a tiny creator studio".
1. List 25–40 objects that belong there (walls, floor, desk, chair, lamp, plants, shelves, camera, posters…). Order them back to front so the drawing order is correct.
2. Draw everything with an isometric projection (30° angles) as simple 3D blocks with three shades per object (top light, left mid, right dark).
3. 1080x1920, 60fps, ~8s. Cream background, a small header like "CREATOR STUDIO / ISOMETRIC".
4. Objects drop in one by one with a little bounce and a soft shadow. A counter underneath: "PIECES n / N" with a progress bar.
5. When it hits N/N: switch day to night (background goes deep purple, windows show stars, lamps and screens glow).
6. Keep a slow camera orbit or float so it never freezes. Render to out/isometric.mp4.
