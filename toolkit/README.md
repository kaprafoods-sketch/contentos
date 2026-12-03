# Claude Toolkit: start here

Everything you sent, merged and sorted. Four things live in this folder.

| File | What it is | When you use it |
|---|---|---|
| `MASTER-SETUP-PROMPT.md` | One prompt that audits your machine and installs the tools | Once, on your own computer |
| `LIBRARY.md` | The 600+ guides, skills and links, sorted by job with a shortlist for each | When you want to learn or build something specific |
| `prompts/dog-walk-animation-styles.md` | The 10 style animation pack, cleaned up | When making motion content |
| `sources/` | Both original files, untouched | Reference and audit trail |

## Setup in three steps

1. Open Claude Code on your own computer, in any folder.
2. Open `MASTER-SETUP-PROMPT.md`, copy from `=== PROMPT START ===` to the end, paste it in.
3. Answer its approval questions. When it finishes, open `~/Claude-Code-Toolkit/TODO-FOR-ME.md` and do the logins it lists.

Default settings install three packs: CORE, CONTENT and DESIGN, with Superpowers as the one workflow framework. That is about 20 tools, not 65. Change the PACKS line to add BUILD, RESEARCH or OFFICE later. Running it again is safe, it skips what is already there.

Want to look before you leap? Set `MODE = audit-only`. It reports and changes nothing.

## What changed from the prompt you drafted

Your draft told Claude to install all 30 tools. I changed the approach, and you should know why before you run it.

**1. Install by pack, not everything.** Across your lists there are 65 distinct tools once duplicates are removed (30 in the first list, 32 new ones in the 42 list, 3 new ones in the design list). Every installed skill and MCP server costs context in every session, whether you use it or not. Installing all 65 makes Claude slower, more expensive and more confused about which tool to pick.

**2. One workflow framework, not five.** Superpowers, gstack, GSD, BMAD and ECC each try to control how Claude plans and executes. They give conflicting instructions when stacked. The prompt installs exactly one. I set Superpowers as the default because it comes through the official plugin marketplace and is the lightest to remove. That is a judgement call, not a tested result.

**3. Three tools need your explicit yes.** Headroom wraps and rewrites your traffic to Claude. Claude-Mem records your sessions through hooks. Agent Reach may use your logged in accounts to read social platforms. These are not unsafe by definition, but they are the kind of thing you approve knowingly, not as item 17 of 30. They are tier C, off by default.

**4. Nothing is trusted until checked.** These lists came from Instagram and LinkedIn carousels. The prompt treats every repo and command as unverified and reads the upstream README and the install script before running anything.

**5. It works on any OS.** Your draft assumed macOS. This one detects the system.

**6. Fewer documents.** Your draft asked for six markdown files plus five empty team folders. This produces four files you will actually open.

**7. Fixed broken commands.** Several commands in the pasted text had double hyphens converted to dashes, so they would have failed. Details in `LIBRARY.md` section 10.

## What is verified and what is not

Facts:

- Counts and deduplication are exact, taken from the files you sent.
- Every link in `LIBRARY.md` was copied by script from your source files, not retyped.
- Linktree links 3 to 9 have malformed Drive IDs in the source file.

Not verified:

- I could not reach GitHub from this session (access here is limited to this one repo), so I have not confirmed that any of the 53 repos exist, are maintained, or still use the listed install command. The master prompt does that check on your machine as its first rule.
- I did not open any guide or Drive link. The shortlists are sorted on titles and summaries.
- Seven tools I do not recognise at all. They are listed in `LIBRARY.md` section 10 and marked verify first in the manifest.

## Already covered on your account

This Claude account already has connectors for Google Drive, Vercel, Firecrawl, ElevenLabs, HyperFrames and Canva, and Composio as an automation layer. So several items on the 42 list (Drive, Vercel, Firecrawl, ElevenLabs, Zapier) may need nothing on your local machine either. The audit phase checks and marks them as covered.

Figma, Notion and Slack are configured but not signed in.

## My recommendation on order

1. Run the prompt in `audit-only` mode first. Five minutes, zero risk, and you see what you already have.
2. Run it with the defaults.
3. Use the setup for two weeks on real work in this repo.
4. Only then add a pack or trial a tier C tool, one at a time, so you can tell what actually helped.

The real risk here is not a bad install. It is spending a weekend configuring 65 tools and then using four. The skills you already built for yourself (reel scripts, Uhire brand, pitch deck, JD templates) are worth more than most of this list because they encode your own process.
