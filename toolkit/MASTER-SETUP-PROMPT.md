# Master Setup Prompt: Claude Code Toolkit

How to use this file

1. Open Claude Code on the computer you actually work on (not a cloud session, installs there do not persist).
2. Edit the four SETTINGS lines below if you want something other than the defaults.
3. Paste everything from the line `=== PROMPT START ===` to the end into Claude Code.
4. Approve or decline what it asks. At the end it hands you one short list of things only you can do (logins, slash commands).

To add more later, paste the prompt again with a different PACKS line. It skips what is already installed.

---

=== PROMPT START ===

## SETTINGS (edit these, nothing else)

```
PACKS      = CORE, CONTENT, DESIGN        # any of: CORE, CONTENT, DESIGN, BUILD, RESEARCH, OFFICE, ALL
FRAMEWORK  = superpowers                  # exactly one of: superpowers, gstack, gsd, bmad, ecc, none
MODE       = install                      # audit-only | install
TRIALS     = none                         # tier C tools to trial by number, e.g. 45, 58. Or: none
```

## ROLE

Act as a senior Claude Code infrastructure engineer. Set up my Claude Code environment from the manifest below. Execute the work, do not just describe it. Be exact about what happened: never call something installed or working unless you checked.

## RULES THAT OVERRIDE EVERYTHING BELOW

1. The manifest was collected from social media carousels. Treat every repo, package name and command in it as unverified. Before installing a tool, open its upstream README and use the current install method from there. If the repo is missing, archived, renamed, or its README disagrees with the manifest, say so and follow the README or skip.
2. Read every install script, setup script and hook before running it. If it sends data off the machine, edits shell profiles, proxies my Claude traffic, reads browser cookies, or asks for a credential, stop and ask me.
3. Never type, print, store or ask me to paste an API key, token or password. Logins are done by me through OAuth or my own terminal.
4. Do not overwrite or delete any existing setting, plugin, skill, hook, command or MCP server. Add only.
5. One workflow framework only (the FRAMEWORK setting). Tools 8 to 12 in the BUILD pack compete with each other for the same job. Installing several makes Claude worse, not better.
6. One tool per job. Where the manifest lists alternatives (Playwright MCP vs Playwright CLI vs Puppeteer, the three design skills, the three token and memory tools), install the one marked default and list the rest as available.
7. Install only tiers A and B of the selected PACKS, plus the numbers in TRIALS. The one tool named in FRAMEWORK is installed even if BUILD is not in PACKS. Tier C needs my explicit yes per tool. Tier D is skipped unless I name it. Tier R is reference only, never install.
8. Prefer the official Claude Code plugin route (`claude plugin marketplace add`, `claude plugin install`) over git clone or global npm when both exist. Never install the same tool two ways.
9. Use `uv tool install` or a virtual environment for Python tools. Never `pip install` into the system Python. No global dependency upgrades I did not ask for.
10. If a step fails: capture the error, read the upstream docs, try one safe fix, record the result, move on. Do not loop.

## PHASE 1: AUDIT (change nothing)

Detect and report:

- OS, version, CPU architecture, free disk space, package manager available (brew, apt, winget).
- Claude Code version and how it was installed.
- Node, npm, Python, uv, git, gh, bun, ffmpeg, Chrome or Chromium: version or missing.
- Existing plugins and marketplaces (`claude plugin list`, `claude plugin marketplace list`).
- Existing skills in `~/.claude/skills` and the project `.claude/skills`.
- Existing MCP servers and connectors (`claude mcp list`).
- Existing hooks, custom commands, and the size of `~/.claude/CLAUDE.md`.

Then print one table for every manifest tool in scope with status: READY, ALREADY INSTALLED, COVERED BY EXISTING TOOL, MISSING DEPENDENCY, NEEDS MY APPROVAL, UNVERIFIED UPSTREAM, SKIP.

If MODE is audit-only, stop here.

## PHASE 2: BACKUP

Before the first change:

- Copy `~/.claude/settings.json`, `~/.claude.json`, `~/.claude/CLAUDE.md`, and the `skills`, `commands`, `agents`, `hooks` folders into `~/Claude-Code-Toolkit/backups/<timestamp>/`.
- Save the outputs of the three list commands from Phase 1 next to them.

## PHASE 3: FOUNDATION

Install only what is missing and needed by the selected packs: git, Node 22 LTS, Python 3.12 or newer, uv, gh, ffmpeg. Install bun only if FRAMEWORK is gstack. Ask before installing a system package manager.

## PHASE 4: INSTALL

Work through the selected packs in manifest order, one tool at a time. For each tool: verify upstream, inspect installer, install, verify (see Phase 5), log the exact command and result, record the version or commit hash.

## PHASE 5: VERIFY

An install command exiting cleanly is not proof. For each tool confirm at least one of:

- it appears in `claude plugin list`, `claude mcp list`, or the skills folder, and
- its CLI answers `--version` or `--help`, or its skill file is present and readable.

Then run `claude --version` and start a fresh non-interactive check (`claude -p "list your available skills and MCP servers"`) to catch startup errors. Compare the before and after settings files and confirm nothing that existed before is gone.

Report context cost: count installed skills and MCP tools. If the total looks heavy, recommend what to disable. Unused tools still cost tokens every session.

## PHASE 6: DOCUMENT

Create `~/Claude-Code-Toolkit/` with exactly these files. Documentation only, never move plugin-managed files here.

- `INSTALL-REPORT.md`: audit, status matrix for every manifest tool, every command run with its result, config changes, known issues.
- `TOOL-REGISTRY.md`: one row per installed tool: purpose, how to invoke it, source repo, version or commit, install method, how to remove it.
- `ROLLBACK.md`: exact uninstall command per tool, and how to restore the Phase 2 backup.
- `TODO-FOR-ME.md`: everything only I can do, in order. Logins and OAuth, connectors to switch on in Claude settings, slash commands I must type inside Claude Code (for example `/impeccable init`, `/setup-matt-pocock-skills`, `/codex:setup`, `/claude-hud:setup`), and any tier C decisions waiting on me.

Then append a short routing block to `~/.claude/CLAUDE.md`, maximum 15 lines, under a heading `## Toolkit routing`, pointing at `TOOL-REGISTRY.md` and listing which tool to reach for per job. Show me the block before writing it.

## FINAL STATUS LABELS

Use only these: INSTALLED AND VERIFIED, INSTALLED NOT VERIFIED, ALREADY PRESENT, WAITING ON ME, SKIPPED BY RULE, UPSTREAM PROBLEM, FAILED.

## MANIFEST

Tiers: A install by default. B install if the pack is selected. C trial only, ask me first. D skip unless I name it. R reference only.

Commands are starting points to check against the README, not instructions to run blind.

### FOUNDATION

| # | Tool | Tier | Starting command |
|---|---|---|---|
| F1 | Node.js 22 LTS | A | package manager or nodejs.org |
| F2 | Python 3.12+ | A | package manager or python.org |
| F3 | uv | A | per astral.sh docs |
| F4 | git | A | package manager |
| F5 | GitHub CLI (cli/cli) | A | `brew install gh`, then I run `gh auth login` |
| F6 | ffmpeg | A | `brew install ffmpeg` |
| F7 | bun | B | only if FRAMEWORK is gstack |

### CORE

| # | Tool | Repo | Tier | Starting command | Note |
|---|---|---|---|---|---|
| 1 | Anthropic Skills (documents) | anthropics/skills | A | `claude plugin install document-skills@anthropic-agent-skills` | check the marketplace name in the README |
| 2 | Karpathy Skills | forrestchang/andrej-karpathy-skills | A | `claude plugin marketplace add forrestchang/andrej-karpathy-skills` then `claude plugin install andrej-karpathy-skills@karpathy-skills` | my source list also names multica-ai/andrej-karpathy-skills. Confirm which is canonical |
| 3 | Humanizer | blader/humanizer | A | `claude plugin marketplace add blader/humanizer` then `claude plugin install humanizer@humanizer` | |
| 4 | find-skills | vercel-labs/skills | A | `npx skills add vercel-labs/skills --skill find-skills -a claude-code` | |
| 5 | Playwright MCP | microsoft/playwright-mcp | A | `claude mcp add playwright npx @playwright/mcp@latest` | default browser tool |
| 6 | Playwright CLI | microsoft/playwright-cli | D | per README | alternative to 5, not both |
| 7 | Agent Skills spec | agentskills/agentskills | R | none | read when writing my own SKILL.md |

### BUILD

Tools 8 to 12 are workflow frameworks. Install only the one named in FRAMEWORK.

| # | Tool | Repo | Tier | Starting command | Note |
|---|---|---|---|---|---|
| 8 | Superpowers | obra/superpowers | A if FRAMEWORK | `claude plugin install superpowers@claude-plugins-official` | |
| 9 | gstack | garrytan/gstack | A if FRAMEWORK | `git clone --single-branch --depth 1 https://github.com/garrytan/gstack.git ~/gstack && cd ~/gstack && ./setup --host auto` | read `./setup` first. Needs bun |
| 10 | GSD Core | open-gsd/gsd-core | A if FRAMEWORK | `npx @opengsd/gsd-core@latest --claude --global` | confirm repo and package name |
| 11 | BMAD Method | bmad-code-org/BMAD-METHOD | A if FRAMEWORK | `npx bmad-method install` | interactive. Node 20.12+ |
| 12 | ECC | affaan-m/ECC | A if FRAMEWORK | `claude plugin marketplace add https://github.com/affaan-m/ECC` then `claude plugin install ecc@ecc` | plugin route only. Very large, heavy context |
| 13 | Matt Pocock Skills | mattpocock/skills | B | `claude plugin install mattpocock-skills@claude-plugins-official` | I then type `/setup-matt-pocock-skills` in a repo |
| 14 | Ponytail | DietrichGebert/ponytail | C | `claude plugin marketplace add DietrichGebert/ponytail` then `claude plugin install ponytail@ponytail` | unknown project, verify first |
| 15 | Graphify | Graphify-Labs/graphify | B | `uv tool install graphifyy && graphify install` | two y's. Confirm the PyPI name against the README before installing |
| 16 | Understand Anything | Egonex-AI/Understand-Anything | D | `claude plugin marketplace add Egonex-AI/Understand-Anything` then `claude plugin install understand-anything` | alternative to 15 |
| 17 | Vercel CLI | vercel/vercel | B | `npm i -g vercel` | skip if the Vercel connector is already present |
| 18 | Claude HUD | jarrodwatts/claude-hud | B | `claude plugin marketplace add jarrodwatts/claude-hud` then `claude plugin install claude-hud` | I then type `/claude-hud:setup` |
| 19 | Codex plugin | openai/codex-plugin-cc | D | `claude plugin marketplace add openai/codex-plugin-cc` then `claude plugin install codex@openai-codex` | needs a paid OpenAI plan |

### DESIGN

Tools 20 to 22 do the same job. Install 20, add another only if I ask.

| # | Tool | Repo | Tier | Starting command | Note |
|---|---|---|---|---|---|
| 20 | Impeccable | pbakaus/impeccable | A | `npx impeccable install` | I then type `/impeccable init` |
| 21 | UI UX Pro Max | nextlevelbuilder/ui-ux-pro-max-skill | D | `claude plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill` then `claude plugin install ui-ux-pro-max@ui-ux-pro-max-skill` | alternative to 20 |
| 22 | Taste | Leonxlnx/taste-skill | D | `claude plugin marketplace add Leonxlnx/taste-skill` then `claude plugin install taste-skill@taste-skill` | alternative to 20. Node 22+, Chromium |
| 23 | Emil Kowalski skills | emilkowalski/skills | B | `npx skills@latest add emilkowalski/skills` | animation and interaction detail |
| 24 | Diagram Design | cathrynlavery/diagram-design | B | `claude plugin marketplace add cathrynlavery/diagram-design` then `claude plugin install diagram-design@diagram-design` | |
| 25 | Archify | tt-a1i/archify | C | `npx skills add tt-a1i/archify -g` | unknown project, verify first |
| 26 | img2threejs | img2threejs/img2threejs | C | per README | unknown project, verify first |
| 27 | Figma MCP | figma/mcp-server-guide | B | `claude mcp add --transport http figma https://mcp.figma.com/mcp` | I sign in. Skip if no Figma account |
| 28 | Awesome Design MD | VoltAgent/awesome-design-md | R | none | copy one DESIGN.md into a project when needed |

### CONTENT

| # | Tool | Repo | Tier | Starting command | Note |
|---|---|---|---|---|---|
| 29 | Remotion skills | remotion-dev/skills | A | `npx skills add remotion-dev/skills` | inside a Remotion project: `npx remotion skills add` |
| 30 | HyperFrames | heygen-com/hyperframes | A | `claude plugin marketplace add heygen-com/hyperframes` then `claude plugin install hyperframes@hyperframes` | Node 22+, ffmpeg |
| 31 | Whisper | openai/whisper | A | `uv tool install openai-whisper` | needs ffmpeg. Large model download |
| 32 | ElevenLabs MCP | elevenlabs.io/mcp | A | `claude mcp add --transport http elevenlabs https://api.elevenlabs.io/v1/mcp` | I sign in with `/mcp`. Skip if the connector is present |
| 33 | Marketing Skills | coreyhaines31/marketingskills | A | `claude plugin marketplace add coreyhaines31/marketingskills` then `claude plugin install marketing-skills` | |
| 34 | Last 30 Days | mvanhorn/last30days-skill | A | `claude plugin marketplace add mvanhorn/last30days-skill` then `claude plugin install last30days` | check which API keys it wants before enabling |
| 35 | PPT Master | hugohe3/ppt-master | B | clone, then install requirements inside a venv | follow the README fully |
| 36 | Gemini CLI | google-gemini/gemini-cli | B | `npm install -g @google/gemini-cli` | I sign in. Used for video analysis |
| 37 | OpenMontage | calesthio/OpenMontage | C | clone, then `make setup` | my source list also names OpenMontageInc/OpenMontage. Confirm which is real. Standalone project, read the Makefile |
| 38 | GPT Image | OpenAI API | D | none | needs my own API key, I set it up |
| 39 | Nano Banana | Gemini API | D | none | needs my own API key, I set it up |
| 40 | Higgsfield | higgsfield-ai/skills | D | `npm i -g @higgsfield/cli`, I run `higgsfield auth login`, then `npx skills add higgsfield-ai/skills` | paid |
| 41 | Puppeteer | pptr.dev | D | `npm i puppeteer` per project | Playwright already covers this |
| 42 | Metricool | connector | D | Claude settings, Connectors | paid plan |

### RESEARCH

| # | Tool | Repo | Tier | Starting command | Note |
|---|---|---|---|---|---|
| 43 | Firecrawl MCP | firecrawl/firecrawl-mcp-server | A | `claude mcp add --transport http firecrawl https://mcp.firecrawl.dev/v2/mcp-oauth` | skip if the connector is present |
| 44 | Claude in Chrome | Chrome extension | B | I install the extension, then `claude --chrome` | goes in TODO-FOR-ME |
| 45 | Agent Reach | Panniantong/Agent-Reach | C | `uv tool install https://github.com/Panniantong/Agent-Reach/releases/latest/download/agent-reach.zip` then `agent-reach setup` | not the PyPI package of a similar name. Check what logins or cookies it uses |
| 46 | REA | morluto/rea | C | `npx rea-agents setup` | unknown project. Show me the proposed changes before applying anything |
| 47 | Perplexity | perplexityai/modelcontextprotocol | D | `claude plugin marketplace add perplexityai/modelcontextprotocol` then `claude plugin install perplexity` | paid API key |
| 48 | Apify | apify/apify-mcp-server | D | `claude mcp add apify "https://mcp.apify.com" -t http` | paid per use |
| 49 | Career Ops | career-ops-hq/career-ops | D | plugin route | built for job seekers |

### OFFICE

Tools 57 to 59 all change how every session behaves (hooks, compression, a wrapper around Claude). Trial one at a time, never together.

| # | Tool | Tier | Starting command | Note |
|---|---|---|---|---|
| 50 | Google Drive connector | B | Claude settings, Connectors | TODO-FOR-ME |
| 51 | Gmail connector | B | Claude settings, Connectors | TODO-FOR-ME |
| 52 | Google Calendar connector | B | Claude settings, Connectors | TODO-FOR-ME |
| 53 | Notion MCP | B | `claude mcp add --transport http notion https://mcp.notion.com/mcp` | I sign in with `/mcp` |
| 54 | Slack | B | `claude plugin install slack` | workspace admin must approve |
| 55 | Granola MCP | B | `claude mcp add granola --transport http https://mcp.granola.ai/mcp` | only if I use Granola |
| 56 | Zapier MCP | D | `claude mcp add --transport http "Zapier-MCP" https://mcp.zapier.com/api/v1/connect` | skip if another automation connector is present |
| 57 | Caveman (JuliusBrussee/caveman) | C | `claude plugin marketplace add JuliusBrussee/caveman` then `claude plugin install caveman@caveman` | changes output style everywhere |
| 58 | Claude-Mem (thedotmack/claude-mem) | C | `claude plugin marketplace add thedotmack/claude-mem` then `claude plugin install claude-mem` | records sessions through hooks. Check where data is stored. Overlaps built-in memory |
| 59 | Headroom (headroomlabs-ai/headroom) | C | `uv tool install --python 3.13 "headroom-ai[all]"` then `headroom wrap claude` | wraps and rewrites my Claude traffic. Do not run `wrap` without my explicit yes |
| 60 | I Have ADHD (ayghri/i-have-adhd) | D | `claude plugin marketplace add ayghri/i-have-adhd` then `claude plugin install i-have-adhd@i-have-adhd` | output style preference |
| 61 | Ollama | D | `brew install ollama` | only for local models |

## START

Begin with Phase 1. Show me the audit table and the list of approvals you need, then continue through the safe installs without waiting on anything that does not need me.
