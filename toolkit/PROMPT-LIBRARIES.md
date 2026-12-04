# Prompt libraries (reference, paste to use, nothing here is installed)

Saved 4 Dec 2026 from the animation master install prompt. Counts and claims are as sent unless marked live-checked. Nothing below was re-verified in this session.

## L1. Dog Walk: 10 animation styles

Paste the base scene first, then add exactly ONE style. Ask for "render it as a 1080x1920 MP4" to get a video. Tweak with "slower walk", "bigger dog", "more glow".

Note for this repo: the base prompt says Remotion. The existing reels here use the canvas + Playwright + ffmpeg pipeline, which does the same job. Swap the word if you want it built on the house pipeline.

### Base scene (verbatim)

Code a 5-second vertical animation (1080x1920, 60 fps) with Remotion and an HTML canvas. Side view of a man (hoodie, trousers, shoes, short hair) walking his dog through a park from left to right. He holds a red leash in his front hand, it hangs in a soft curve to the dog's collar. The dog (medium size, golden coat) trots about one metre ahead of him with its tail wagging. The camera tracks both of them smoothly. Behind them the park scrolls past: round trees, a wooden bench, street lamps, bushes and soft hills. Build one shared rig: the man's walk cycle (hips, knees, ankles, shoulders, elbows, a small head bob) and the dog's trot (diagonal leg pairs, body bob, wagging tail). Both move at the same speed with no foot sliding. Draw every body part as rounded capsules so each style below can restyle the same shapes. Everything must be deterministic (no random without a seed).

### Styles (verbatim, add exactly one)

1. **Cyberpunk Neon**: Style: cyberpunk neon. Rainy night park in front of a megacity skyline with lit windows in pink, cyan and yellow, and a glowing pink "PARK 88" sign. The man and the dog are solid shaded shapes in their real colours (white hoodie, navy trousers, golden dog), with a pink rim light on the left edge and a cyan rim light on the right. Neon glow on the leash. Rain streaks falling, a wet black ground that mirrors everything below the horizon line.

2. **Paper Cutout**: Style: paper cutout. Warm kraft-paper background with fibre texture, layered paper hills, trees and bench cut from coloured card. Every shape has a soft drop shadow so the layers float above each other, and a thin white paper edge. The man (red hoodie) and the dog are jointed paper pieces.

3. **Hologram**: Style: hologram. Black background, a glowing cyan grid floor. The man, the dog and the whole park are drawn as translucent cyan wireframe light with a strong glow and faint fill, plus moving scanlines. Projector rings glow under the man and the dog. Floating sci-fi labels: "PARK // ZONE 3", "WALKER_042 · ID VERIFIED", "K9 · DOG · LEASH 1.6 m".

4. **Isometric**: Style: isometric. Pastel lilac background, an isometric lawn of mint tiles with a peach path running diagonally. Shear the side-view scene onto the iso plane so the man and the dog walk diagonally down to the right. Trees, lamps and the bench sit behind the path. Soft purple shadows under the characters, small floating icon chips (a heart, a check) and a white pill label "WALK 2.4 km".

5. **Pop Art**: Style: pop art comic. Bright yellow background with a sunburst of rays and pink halftone dots. A cyan ground with blue halftone dots and a white path. Bold flat colours (red hoodie, blue trousers, orange dog), thick black outlines around each silhouette only (not around every joint), and dark halftone dots shading the lower half of each shape. A white spiky speech bubble "WOOF!" in red comic letters above the dog and a caption box "MEANWHILE..." in the top corner.

6. **Thermal Cam**: Style: thermal camera. Dark purple cold background, trees and ground in cool blues and violets, slightly blurred. The man and the dog glow hot: yellow head, orange body, red legs. HUD: a circle marker following his head "SP1 36.9°C", one on the dog "SP2 38.6°C", a temperature scale bar on the right, a yellow REC bar, a timestamp and "TRACK: MAN + DOG · 1.32 m/s".

7. **Anime Cel**: Style: anime cel. Bright blue sky with soft white clouds, green hills, flat colours with clean dark outlines. The man has spiky brown anime hair, a big dark eye and a pink blush on his cheek (all attached to his head so they move with it). The dog is a shiba-like orange dog with a cream snout.

8. **Sunset Silhouette**: Style: sunset silhouette. Sky gradient from deep purple at the top through pink to orange and gold at the horizon, a big pale sun sitting low, thin pink cloud streaks, layered purple hills and a few birds. The man, the dog, the trees, lamps and bench are pure black silhouettes with a soft orange glow around their outer edge only. Black ground with grass tufts along the horizon.

9. **Ukiyo-e**: Style: ukiyo-e Japanese woodblock print. Cream washi paper with wood grain and fibres, an indigo gradient at the top of the sky, a big red sun, Mount Fuji with a white snow cap, long stylised cloud bands with ink outlines. Muted flat colours (indigo hoodie, brown trousers, ochre dog) with thick ink outlines around each silhouette. A vertical title cartouche "犬散歩" and a small red seal stamp in the top corner.

10. **Claymation**: Style: claymation. Warm beige studio background, soft blurred park behind like a macro lens. Every body part looks like rounded plasticine with a soft highlight on the top left and a darker edge on the bottom right. Soft contact shadows under the man and the dog. The man has a big white bead eye with a black pupil that stays fixed on his face.

## L2. Office worker: 10 animation styles (image, then image to video)

**INCOMPLETE. Summaries only.** The full verbatim image and motion prompts were not in the source file. They are in Jatin's message of 4 Dec 2026, 21:36 IST. Paste them here from that message. Do not reconstruct them from these summaries.

Workflow:
1. Make the main character: paste the Claymation image prompt into ChatGPT image generation or any image model. This is the base image (office worker walking with a stack of papers).
2. Switch the style: upload the base image and paste ONE "Turn this image into…" prompt. Same guy, same pose, new style.
3. Animate: put each image into an image-to-video model (Google Flow / Veo, Kling, Runway) as the start frame, 9:16, 8 seconds, with that style's motion prompt.
4. Compile: ask Claude for "a 1080x1920 compilation: black background, title '10 Claude Animation styles', a numbered list on the left and a card on the right that plays each clip for about 1.2 seconds with a horizontal wipe, then a grid of 6 clips at the end."

| # | Style | Look (summary) | Motion (summary) |
|---|---|---|---|
| 1 | Claymation (base) | Stop-motion miniature on a tabletop stage. Off-white clay shirt, crimson tie, navy trousers, stack of white papers. Sandstone-ochre wall, terracotta floor, desk, chair, bar-chart monitor, whiteboard, wall clock, window with clay city buildings. | 8s 9:16 stop-motion tracking shot, stepped 12 fps (on twos), zero motion blur |
| 2 | Anime | Japanese 2D film still, fine dark-brown ink outlines, two-tone cel shading, gouache background. Sunlit summer room, cream wall, oak floor, window onto cumulus clouds over a cerulean sea and green coastal hills. | 8s 9:16, character on twos (12 fps), smooth 24 fps multi-plane background pan |
| 3 | Pixel Art | Crisp 16-bit game scene, aliased pixel grid, one-pixel outlines, dithering. Synthwave night office, indigo-purple wall, dark-blue brick floor, purple skyline with cyan windows, neon-pink rooflines, palm silhouette. | 8s 9:16 side-scroller, stepped 8 to 10 fps sprite animation, strict pixel grid |
| 4 | Flat Vector | Lineless 2D geometric shapes, solid fills, flat shadow planes, no outlines or gradients. Botanical studio, sage and forest-green wall, green arch framing the window, warm-cream floor, cream sun circle. | 8s 9:16 motion-graphics tracking shot, smooth 24 fps vector puppet |
| 5 | Comic Book | Vintage pop-art print, variable India-ink outlines, spot blacks, crosshatching, Ben-Day dots. Urban loft, red-brick and cream wall, ivory floor, teal and red skyscrapers under a yellow halftone sky with red sunburst. | 8s 9:16 hand-inked tracking shot, on twos (12 fps) |
| 6 | 3D Animation | Theatrical CGI still, stylised 3D forms, subsurface skin, groomed hair, woven fabric shaders, warm global illumination. Late-night studio, midnight-blue wall with string lights in bokeh, dark polished wood floor, huge full moon. | 8s 9:16, silky 24 fps feature animation, subtle motion blur |
| 7 | Cartoon | Western 2D TV cartoon, bold uniform black outlines, rounded shapes, saturated flat cel shading. Violet wall, tangerine floor, lime and cyan chart board, red chair, cactus, desert mesas under a magenta and orange sunburst sky. | 8s 9:16, snappy 12 to 24 fps cel animation |
| 8 | Retro Low-Poly | Flat-shaded triangular and quad facets, hard edges, blocky volumes. Frost-white and powder-blue wall, snow-white polygonal floor, jagged low-poly mountains, pines, turquoise lake. | 8s 9:16, clean 24 fps rigid skeletal game-engine motion |
| 9 | Storybook | Hand-painted, warm-sepia ink and coloured-pencil outlines, watercolour washes, paper grain. Golden-hour cottage office, parchment wall, honey-oak floor, lavender hills, sage trees, pale-gold sun in a dusty-rose sky. | 8s 9:16 watercolour and ink tracking shot, on twos (12 fps) |
| 10 | Toy Bricks | Glossy interlocking ABS bricks, studded plates, minifigure with moulded hair, printed face, C-shaped hands, hinged legs, macro depth of field. Yellow and blue brick wall, green baseplate, modular brick buildings, striped awnings, brick tree. | 8s 9:16 macro toy-brick CGI, smooth 24 fps, crisp hinge articulation |

Tip: for a different character or place, ask Claude to rewrite the base prompt and keep the side view and the centred full-body framing so every style matches.

## L3. The Shrimp Prompts (Seedance 2.5 + ChatGPT Image 2)

Source: https://claude.ai/artifact/MAX2neXc5fuwVMen5M7Aat ("The Shrimp Prompts", 3 shots x 4 seconds). The page itself says: "Content is user-generated and unverified."

**INCOMPLETE. Summaries only.** The full verbatim prompt text is on the artifact page. Copy it from there.

How it was made:
1. Character: in ChatGPT Image 2, generate one character sheet with a full-body front view, a full-body back view and a close-up portrait.
2. Location: generate one clean, front-facing shot of the room with an empty wall above the bed. That wall is where the notification floats.
3. Animate in Seedance: upload the images in the order listed on each card, paste the prompt, generate. The @Image tags follow the upload order.

The 5 prompts (summaries):
1. **Character reference sheet**: three panels in one wide 16:9 image (front full-body, back full-body, close-up portrait), same woman in all three. About 25, slim, long wavy golden-blonde hair to the waist, blue-green eyes. Oversized cropped velour polo sweater in cream and periwinkle stripes with pink and dark brown pinstripes. High-waisted wide-leg trousers in sage-green and white vertical stripes. White socks. Use as "@Image2 character".
2. **Location**: vertical 9:16 smartphone photo of a cosy bedroom, straight on from the foot of the bed. Empty pale warm-grey wall above a beige velvet tufted headboard, two baby-blue pillows, two white pillows, pink textured throw, cream fluffy blanket, oak nightstands (yellow vase with white peonies and yellow chrysanthemums left, pink candle right), two warm amber wall sconces. Use as "@Image1 room".
3. **Shot 1, CRUMPLE**: she reaches up, crumples the "This can be a hook" comment card into a paper ball and throws it out of frame. Upload: @Image1 room / @Image2 character / @Image3 comment screenshot. 4 seconds, locked-off static camera, 47° lens, single continuous take.
4. **Shot 2, BURN**: she lights the bottom edge of the question sticker with a lighter. It burns in place bottom to top until only ash is left. Upload: @Image1 room / @Image2 character / @Image3 question sticker screenshot.
5. **Shot 3, WIPE**: she sprays the iOS glass Instagram notification ("katrina_pahomova" / "This can be a HOOK" / "now") and wipes it away with a cloth in two strokes, like cleaning a window. Upload: @Image1 room / @Image2 character only (notification described in text).

Tips:
- Kill the glow: describe floating UI cards as matte and non-emissive, same exposure as the room, and cut the screenshot out of any black background before uploading.
- Keep the camera locked: static frontal camera, normal 47° lens.
- Start mid-action: the first frame already contains the character and the card.
- Fix spelling in editing: generate the motion anyway and lay the exact text over it in the editor.

## L4 to L8. Motion prompt libraries (links, copy prompts one by one)

| # | Library | Link | Count as sent | Live-check note (4 Dec 2026, by the source, not by this session) |
|---|---|---|---|---|
| L4 | Motif | https://createmotion.io/prompts | 861 prompts | Page says 48 featured, "chosen from 901 prompts in the archive", updated 2 Dec 2026. Counts do not match. |
| L5 | Scenes | https://scenes.design | 282 scenes | Categories sum to 355. Counts do not match. Each scene is HyperFrames code (HTML/CSS/GSAP) with its prompt. |
| L6 | Motion Graphics | https://motion-graphics.org | 180 most-viewed Claude videos | "All 180 videos" matches. 50 with the creator's own prompt is as sent, not verified. |
| L7 | Codearia | https://academy.codearia.com/en/apps/motion-prompts | 306 clips | "306 clips · 212 open to everyone". 60% open, 40% Pro. Canvas, SVG, GSAP, Three.js, shaders. |
| L8 | Awesome | https://li-evan.github.io/awesome-opus-5.5-video-prompts | 334 prompts | "334 verified prompts", 302 creators, 9 genres. Copied word for word from creators' posts. |

## Other references

- Launch video guide (Devansh Rastogi, Notion): "Make a Launch Video for Your Project Using Claude Code and brag". https://app.notion.com/p/Make-a-Launch-Video-for-Your-Project-Using-Claude-Code-and-brag-3f5b371be60081b7a73fcef780d79d66
- Awesome Claude Video Skills (a list, not a skill): https://github.com/zhuyansen/awesome-claude-video-skills
- Awwwards MCP (reference only, not installed): https://awwwards-mcp.vercel.app
- Gated, no URL extracted: charliehills animation skills (Instagram DM), millee.md "SHINE" (Instagram DM).
