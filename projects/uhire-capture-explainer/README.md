# Uhire Capture explainer (internal)

About 110 s walkthrough of the Uhire Capture browser extension for the recruiting team.
1920 x 1080, 30 fps, H.264, captions burned in.

**Internal only.** The footage comes from a real screen recording and shows real candidate data.
Do not post it publicly or share it outside Uhire. For that reason `assets/clips/` and `build/` are git-ignored,
and so are the rendered MP4 and WAV in `deliverables/`.

## Pipeline

| Step | File | What it does |
|---|---|---|
| 1 | `lines.py` | The nine VO lines. Captions are cut from these words. |
| 2 | `tts.py` | Kokoro v1.0 (local, voice `hm_omega`) writes `build/vo_<n>.wav`. Placeholder voice. |
| 3 | `align.py` | faster-whisper word timings, aligned to the written words. |
| 4 | `vo.py` | Places each line in its scene, writes `build/vo.wav` and `timing.js`. |
| 5 | `captions.py` | 2-line, 42-character captions in `captions.js` plus the SRT. |
| 6 | `footage.py` | Cuts cropped JPG frames from the recording into `assets/clips/`. |
| 7 | `uc.js` + `index.html` | Deterministic canvas scenes. `window.renderFrame(f)` draws frame f. |
| 8 | `render.js` | Playwright drives the page, pipes frames to ffmpeg. Modes: video, stills, cues. |
| 9 | `audio.py` | Synthesised music bed and SFX from the cue list, music ducked under the VO. |
| 10 | `render_all.sh` | Runs 4 to 9, renders 4 chunks in parallel, muxes with loudnorm at -16 LUFS. |

## Swapping in a better voice

Replace `build/vo_<n>.wav` with the new takes (same line split), then run `python3 align.py` and `./render_all.sh`.
Scene lengths in `vo.py` (`DUR`) may need a nudge if a take runs longer than its scene.

## Known gaps

- No footage of a successful save (the recording only shows the required-field check blocking Save).
- No footage of Open in Uhire loading a candidate (the page stayed blank in the recording).
- The outro names Jatin as the owner for wrong-field reports. Change it in `uc.js` if someone else owns it.
