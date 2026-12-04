# Animation toolkit: install report

Run: 4 Dec 2026, Claude Code cloud session on the `contentos` repo, branch `claude/kind-darwin-0y48oa`.

## Read this first

1. **This ran in a cloud container, not on a Mac.** The container is wiped when the session ends. Anything installed into `~/.claude`, global npm or `uv tool` here disappears. Only files committed to this repo survive. So the home-folder phases of the prompt (backup of `~/.claude`, `~/Claude-Code-Toolkit/`, the `~/.claude/CLAUDE.md` routing block, plugin installs) were not run. They would have been lost within hours.
2. **This repo does not use Remotion.** All five shipped reels use a house pipeline: deterministic HTML canvas, Playwright frame capture, ffmpeg, Python audio. `projects/opus-motion-reel/README.md` has a section called "Why not the Remotion prompt". Installing Remotion adds a second framework next to a working one, which is what rule 5 of the prompt is meant to prevent.
3. **The manifest breaks its own rule 5.** HyperFrames (A2) is a video framework that competes with Remotion. HyperFrames is also already connected to this account as a hosted connector.
4. **Remotion is not free for every company.** The upstream skills repo ships a `remotion-license` skill. Check remotion.dev/license against your team size before building commercial work on it. Not checked in this session.

## Audit

| Item | Result |
|---|---|
| OS | Ubuntu 24.04.5, x86_64, 4 cores, 60 GB free |
| Package manager | apt (no brew, this is not macOS) |
| Claude Code | 2.1.337 |
| Node / npm | 22.23.5 / 10.9.9 |
| Python / uv | 3.13.18 / 0.11.32 |
| git / gh | 2.43.0 / 2.89.0 |
| ffmpeg | 6.1.1 |
| Chromium | Present via Playwright (`/opt/pw-browsers`) |
| whisper, yt-dlp | Missing |
| Project skills before this run | None (`.claude/` did not exist in the repo) |
| Connectors already on the account | ElevenLabs (restricted), HyperFrames by HeyGen, Canva |

## Status matrix

Upstream check = `git ls-remote` on 4 Dec 2026. It proves the repo exists and gives the HEAD commit. It does not prove the repo is safe, good, or what the carousel claimed. Star counts were not checked.

### Tier A

| # | Tool | Upstream HEAD | Status | Note |
|---|---|---|---|---|
| A1 | Remotion skills | 10b5cd071d | WAITING ON ME | Decide Remotion vs house pipeline first. Cloned and listed, not installed. |
| A2 | HyperFrames | ca034071d0 | SKIPPED BY RULE | Rule 5 (second framework). Hosted connector already present. |
| A3 | /zack-d-films | n/a | INSTALLED AND VERIFIED | `.claude/skills/zack-d-films/SKILL.md` |
| A4 | /versus | n/a | INSTALLED AND VERIFIED | `.claude/skills/versus/SKILL.md` |
| A5 | /scale | n/a | INSTALLED AND VERIFIED | `.claude/skills/scale/SKILL.md` |
| A6 | /isometric | n/a | INSTALLED AND VERIFIED | `.claude/skills/isometric/SKILL.md` |
| A7 | /globe | n/a | INSTALLED AND VERIFIED | `.claude/skills/globe/SKILL.md` |
| A8 | /bar-race | n/a | INSTALLED AND VERIFIED | `.claude/skills/bar-race/SKILL.md` |
| A9 | anidoodle | 4ae27d2c28 | WAITING ON ME | Exists. README not reviewed. |
| A10 | Manim | 637c86fd63 | WAITING ON ME | Well known project. It is a third animation engine (Python). Install only for maths content. |
| A11 | brag | 06379432a9 | WAITING ON ME | Exists. README not reviewed. |
| A12 | huashu-art-motion | 9febcecee7 | WAITING ON ME | Exists. README not reviewed. |
| A13 | Lemo-Opuscar | 439b98af08 | WAITING ON ME | Exists. README not reviewed. |
| A14 | PixelFX | 5294518ce7 | WAITING ON ME | Exists. README not reviewed. |
| A15 | Video ShotCraft | c358f0c84e | WAITING ON ME | Exists. README not reviewed. |
| A16 | Ghost Editor | 68584c7f4e | WAITING ON ME | Exists. README not reviewed. |
| A17 | FFmpeg Skill | e95e3b11ef | WAITING ON ME | Exists. README not reviewed. |
| A18 | Claude Shorts | a369fad9d8 | WAITING ON ME | Exists. README not reviewed. |
| A19 | MotionClone | e791a3b2bd | WAITING ON ME | Exists. README not reviewed. |
| A20 | Motion Skills | e8ba1f4eb2 | WAITING ON ME | Exists. README not reviewed. |
| A21 | yt-dlp | 6f132dc1ce | WAITING ON ME | Well known. A CLI, so it needs the environment setup script to persist. |
| A22 | Whisper | 86098128c0 | WAITING ON ME | Well known. Pulls a multi-GB PyTorch install. The repo already uses faster-whisper, which is lighter. |
| A23 | Awesome Claude Video Skills | a95df60e03 | ALREADY PRESENT | A list. Saved as a link in PROMPT-LIBRARIES.md. |
| A24 | Three.js Skills | 0e181866f0 | WAITING ON ME | Exists. README not reviewed. |
| A25 | Emil Kowalski skills | f2a50de0df | WAITING ON ME | Cloned and listed. About 23 skills, mostly web UI, Swift, Expo and mobile. Only a few bear on video (animate, choreograph, review-animations, animation-vocabulary). Installing the full set is heavy for little gain here. |

"INSTALLED AND VERIFIED" for A3 to A8 means the file is present and readable. No test render was run. The skills tell Claude to use Remotion, which is not set up.

### Tier B (install on demand, none installed)

All exist upstream: video-use 43cfc56683, cut-video cbfd24dcca, claude-code-plugins-plus-skills b773c54b36, clipify 4cf39e7986, AgriciDaniel/claude-video 4253a2b7c6, skill-caption-clip 626bc3221c, omni-captions-skills c58651d832, bradautomates/claude-video 03ceb42f7f, claude-video-vision 4a4f99016f, clawfu-skills 4108f5c010, color-grade-ai a6eef94e0d, autoclip 9643ff4fa1, openmotion c6e3feca2e, VoiceStudio e79b9503f4, social-media-skills 10ca79c0ec, animated-sketch-diagram cfc00615f6, lumreels da4c683292.

Not checked (not GitHub repos): B1 Video Trimmer, B7 B-Roll Overlay, B14 Thumbnail Skills, B26 Stageshow. B25 Puppeteer skipped: Playwright already does this job here. B28 Awwwards MCP is reference only. B30 and B31 have no URL.

### Tier C

Nothing installed, TRIALS = none. C4 ElevenLabs: a restricted ElevenLabs connector is already on the account, so skip. C2 repo exists (glebis/claude-skills 41c8f6566b). C6, C7, C8 have no URL.

## What changed

- Added `.claude/skills/{zack-d-films,versus,scale,isometric,globe,bar-race}/SKILL.md` (text verbatim from the prompt).
- Added `toolkit/PROMPT-LIBRARIES.md` and this file.
- Nothing existing was edited or removed. No packages installed. No settings touched.

## Rollback

```bash
git rm -r .claude/skills toolkit
```

## Known gaps

- Office worker prompts (L2) and Shrimp prompts (L3) are summaries only. The verbatim text has to be pasted in from the original sources.
- No test renders run.
- TOOL-REGISTRY.md, ROLLBACK.md and TODO-FOR-ME.md were folded into this file because only six skills were installed.
