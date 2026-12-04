# Claude reel, directed with Oil UI

A 10 second vertical reel about Claude. 1080 x 1920, 30 fps, with a synthesized sound bed.

Output: `deliverables/claude-oil-reel/Claude_oil_ui_reel_9x16.mp4`

## How Oil UI was used

Oil UI (github.com/oil-oil/oil-ui, MIT, commit 2bd22bc) is a UI design skill, not a video tool. It was not installed and none of its scripts were run. Its design and motion rules were read and applied by hand:

- One north star: a calm sheet of paper where a single prompt box becomes the answer.
- One take: the prompt pill, the answer card and the closing pill are the same element changing size and corner radius. Nothing is cross-faded in.
- New things come from old things: the send button shrinks into the streaming cursor and grows back at the end.
- Two type families (Instrument Serif for display, Inter for text) plus JetBrains Mono for code. One accent colour with a fixed job.
- Groups are separated with space, not lines or nested boxes.
- Exits are faster than entrances. No looping decoration. The only pulse is the cursor while it is working.
- Sample content has uneven, believable numbers, and the chart is labelled as sample data on screen.

## Build

`./render_all.sh` rebuilds it in about 15 seconds. `reel.js` holds the timeline as a pure function of time, `render.js` captures frames with Playwright, `audio.py` synthesizes the sound.

## Notes

- The launch plan, code and channel numbers are made-up demo content. The chart says so on screen.
- The wordmark is plain Instrument Serif text. No Anthropic logo or brand asset is used.
- Frame 0 is empty paper, so pick a later frame as the cover.
- Instrument Serif is under the SIL Open Font License (`assets/fonts/OFL.txt`).
