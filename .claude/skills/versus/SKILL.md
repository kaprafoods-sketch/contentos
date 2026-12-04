---
name: versus
description: Animated split-screen comparison of two habits or choices with live counters. USE WHEN the user types /versus or asks to compare A vs B over time.
---
# versus
Input: "A vs B" (+ optional unit, default "posts" or "times").
1. Pick a fair time frame (e.g. 30 days) and compute the real count for each side.
2. 1080x1920, 60fps, ~8s. Black background, top half = A, bottom half = B, a "VS · DAY n" pill on the divider.
3. Each half: a big label (A on top, B on bottom), a white line stick figure doing the habit, and a huge counter.
4. A shared day clock runs from 1 to N. Each counter ticks when that side acts, with a small orange "+1" that pops and fades.
5. The side that wins gets the accent color (orange) on its number.
6. End: a pill states the takeaway in plain words, e.g. "24 more chances to go viral". Keep everything gently moving at the end.
7. Render to out/versus.mp4.
