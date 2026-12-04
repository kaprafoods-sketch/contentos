---
name: scale
description: True-to-scale height or size comparison of two or more real things. USE WHEN the user types /scale or asks how big or tall something is next to something else.
---
# scale
Input: the things to compare, e.g. "Burj Khalifa next to the Pyramids".
1. Look up the real measurements (state the source) and double-check them. Example: Great Pyramid 139 m, Burj Khalifa 828 m.
2. Convert to one pixel-per-meter scale so both are exactly proportional. Never cheat the scale.
3. 1080x1920, 60fps, ~8s. A setting that fits (desert sunset for the pyramids, a city skyline for towers).
4. Animation: the smaller object first, then the bigger one rises from the ground while the camera pulls back to fit it. Dashed multiple marks (2×, 3×, 4×…) slide up the side as it grows.
5. Labels with name and size next to each object. A small header "TRUE SCALE · HEIGHTS TO SCALE".
6. End on a pill "≈ N× taller" with gentle drifting clouds, sun glow or camera float.
7. Render to out/scale.mp4.
