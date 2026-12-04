---
name: zack-d-films
description: Turn a "what happens when / what if" question into a short 3D-cartoon science explainer video. USE WHEN the user types /zack-d-films or asks for a 3D animated explainer of how something works.
---
# zack-d-films
Input: one question, e.g. "What happens when you drink coffee?"
1. Write ONE short, scientifically correct answer sentence (max 8 words), e.g. "caffeine blocks the 'tired' signal". Check the science before animating.
2. Build a 1080x1920, 60fps, 6–8s Remotion video in a soft 3D-cartoon look: rounded glossy shapes, soft shadows, rim light, gradient background with floating bokeh.
3. Three beats:
   - Hook (0–2s): the everyday moment (a character takes a sip, a ball is thrown…).
   - Inside view (2–5s): zoom into the mechanism with friendly characters (molecules with faces, cells, gears). Label key parts with small pill labels.
   - Payoff (5–8s): the answer sentence pops in word by word, key word in a highlight color, the scene keeps moving (never a still frame).
4. Camera always moves: slow push-in plus a punch-in on the payoff word.
5. Optional: if the user has an image or video model, generate the hook shot as a real 3D-animated clip and composite the labels and text on top.
6. Render to out/zack-d-films.mp4 and report the path.
