# 10 Claude Animation Styles: Dog Walk

Source: creator giveaway pack. Text kept as supplied, only the layout is cleaned up.

## How it works

1. Use Claude Code (works best) or the Claude app with code and artifacts on.
2. Paste the base scene prompt first, then add ONE style prompt.
3. Claude codes the whole animation itself (a canvas drawing per frame). Ask "render it as a 1080x1920 MP4 with Remotion" to get a video.
4. Want a tweak? Just say it: "slower walk", "bigger dog", "more glow".

## Base scene (paste this first)

```
Code a 5-second vertical animation (1080x1920, 60 fps) with Remotion and an HTML canvas. Side view of a man (hoodie, trousers, shoes, short hair) walking his dog through a park from left to right. He holds a red leash in his front hand, it hangs in a soft curve to the dog's collar. The dog (medium size, golden coat) trots about one metre ahead of him with its tail wagging. The camera tracks both of them smoothly. Behind them the park scrolls past: round trees, a wooden bench, street lamps, bushes and soft hills.

Build one shared rig: the man's walk cycle (hips, knees, ankles, shoulders, elbows, a small head bob) and the dog's trot (diagonal leg pairs, body bob, wagging tail). Both move at the same speed with no foot sliding. Draw every body part as rounded capsules so each style below can restyle the same shapes. Everything must be deterministic (no random without a seed).
```

## The 10 styles

### 1. Cyberpunk Neon

```
Style: cyberpunk neon. Rainy night park in front of a megacity skyline with lit windows in pink, cyan and yellow, and a glowing pink "PARK 88" sign. The man and the dog are solid shaded shapes in their real colours (white hoodie, navy trousers, golden dog), with a pink rim light on the left edge and a cyan rim light on the right. Neon glow on the leash. Rain streaks falling, a wet black ground that mirrors everything below the horizon line.
```

### 2. Paper Cutout

```
Style: paper cutout. Warm kraft-paper background with fibre texture, layered paper hills, trees and bench cut from coloured card. Every shape has a soft drop shadow so the layers float above each other, and a thin white paper edge. The man (red hoodie) and the dog are jointed paper pieces.
```

### 3. Hologram

```
Style: hologram. Black background, a glowing cyan grid floor. The man, the dog and the whole park are drawn as translucent cyan wireframe light with a strong glow and faint fill, plus moving scanlines. Projector rings glow under the man and the dog. Floating sci-fi labels: "PARK // ZONE 3", "WALKER_042 · ID VERIFIED", "K9 · DOG · LEASH 1.6 m".
```

### 4. Isometric

```
Style: isometric. Pastel lilac background, an isometric lawn of mint tiles with a peach path running diagonally. Shear the side-view scene onto the iso plane so the man and the dog walk diagonally down to the right. Trees, lamps and the bench sit behind the path. Soft purple shadows under the characters, small floating icon chips (a heart, a check) and a white pill label "WALK 2.4 km".
```

### 5. Pop Art

```
Style: pop art comic. Bright yellow background with a sunburst of rays and pink halftone dots. A cyan ground with blue halftone dots and a white path. Bold flat colours (red hoodie, blue trousers, orange dog), thick black outlines around each silhouette only (not around every joint), and dark halftone dots shading the lower half of each shape. A white spiky speech bubble "WOOF!" in red comic letters above the dog and a caption box "MEANWHILE..." in the top corner.
```

### 6. Thermal Cam

```
Style: thermal camera. Dark purple cold background, trees and ground in cool blues and violets, slightly blurred. The man and the dog glow hot: yellow head, orange body, red legs. HUD: a circle marker following his head "SP1 36.9°C", one on the dog "SP2 38.6°C", a temperature scale bar on the right, a yellow REC bar, a timestamp and "TRACK: MAN + DOG · 1.32 m/s".
```

### 7. Anime Cel

```
Style: anime cel. Bright blue sky with soft white clouds, green hills, flat colours with clean dark outlines. The man has spiky brown anime hair, a big dark eye and a pink blush on his cheek (all attached to his head so they move with it). The dog is a shiba-like orange dog with a cream snout.
```

### 8. Sunset Silhouette

```
Style: sunset silhouette. Sky gradient from deep purple at the top through pink to orange and gold at the horizon, a big pale sun sitting low, thin pink cloud streaks, layered purple hills and a few birds. The man, the dog, the trees, lamps and bench are pure black silhouettes with a soft orange glow around their outer edge only. Black ground with grass tufts along the horizon.
```

### 9. Ukiyo-e

```
Style: ukiyo-e Japanese woodblock print. Cream washi paper with wood grain and fibres, an indigo gradient at the top of the sky, a big red sun, Mount Fuji with a white snow cap, long stylised cloud bands with ink outlines. Muted flat colours (indigo hoodie, brown trousers, ochre dog) with thick ink outlines around each silhouette. A vertical title cartouche "犬散歩" and a small red seal stamp in the top corner.
```

### 10. Claymation

```
Style: claymation. Warm beige studio background, soft blurred park behind like a macro lens. Every body part looks like rounded plasticine with a soft highlight on the top left and a darker edge on the bottom right. Soft contact shadows under the man and the dog. The man has a big white bead eye with a black pupil that stays fixed on his face.
```

## Reusing this for your own subject

The reusable idea is the structure, not the dog: one base prompt that defines a deterministic shared rig, then a separate one-paragraph style prompt layered on top. Swap the base scene for your own subject and the ten style paragraphs still work with small edits.
