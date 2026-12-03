# Uhire Capture explainer: script v1 (for approval)

Internal only. Replaces the Naukri Saver script. Brand, motion, caption and audio rules from the original brief stay as they are.
Source of truth: screen recording of 3 Dec 2026, 6:31 PM (126 s). Every UI label below is copied from that recording.

Target: about 115 s, about 255 words of VO at 140 wpm.

## Scenes

| # | Time | Surface | On screen | VO |
|---|---|---|---|---|
| 1 Hook | 0:00 to 0:07 | Dark | **Unlocked a profile? Stop retyping it.** | Every unlocked Naukri profile costs a credit. Retyping it into our portal costs you ten minutes. |
| 2 Problem | 0:07 to 0:15 | Light, split screen | **25+ fields. Typed by hand. Every time.** | Name, notice period, skills, education, CTC. By hand it is slow, and small typos break our search later. |
| 3 Intro (signature data flow) | 0:15 to 0:24 | Light | **Uhire Capture. Naukri to portal, without retyping.** | Uhire Capture sits next to the profile, reads it along with the CV, and fills our candidate form. You decide what gets saved. |
| 4 Step 1 of 4: Pair | 0:24 to 0:36 | Footage 0:03 to 0:17 | Callout: **Once per browser**. Callout on code: **Works once, expires in 5 minutes** | Step one, once per browser. In the portal, open your profile menu and choose Pair Extension. Type the six letter code into Uhire Capture and click Pair extension. |
| 5 Step 2 of 4: Read | 0:36 to 0:56 | Footage 0:20 to 0:42 | Callouts: **from page / from CV on every field**, on View phone number: **You click this. We never do.** | Step two. Open a profile on Resdex. Uhire Capture reads the page. Click Get attached CV and it reads the CV too. Every field shows where it came from. Need the mobile number? Click View phone number yourself, then Read again. |
| 6 Step 3 of 4: Check | 0:56 to 1:20 | Footage 0:42 to 1:16 | Callouts: **CV and page disagree: you choose** (zoom on Use page value), **Fill by hand** block with teal bracket | Step three. Check the notes at the top. When the CV and the page disagree, the CV is used and you see both. If the page is more current, click Use page value. Anything under Fill by hand, like the fixed and variable CTC split, comes from your call. |
| 7 Step 4 of 4: Save | 1:20 to 1:34 | New clips (see below) | Callout: **Only you save.** On the duplicate note: **No duplicates** | Step four. Review and click Save to Uhire. If the candidate is already in Uhire, it will not be saved again. Click Open in Uhire instead. Download as Markdown keeps the full profile for our knowledge base. |
| 8 Limits | 1:34 to 1:46 | Dark, strike lines | Never clicks View phone number, Call or WhatsApp / Never saves until you click Save to Uhire / Never creates a duplicate | So you know the limits. It never clicks View phone number, Call or WhatsApp. It never saves until you click Save to Uhire. And it never creates a duplicate. |
| 9 Outro | 1:46 to 1:55 | Light | **Pair. Read. Check. Save.** then **Wrong field? Tell Jatin.** | Pair, read, check, save. If a field lands wrong, tell us and we fix the mapping once for everyone. |

VO word count: about 250.

## Changes from the Naukri Saver brief

- Steps are now Pair, Read, Check, Save (was Open, Send, Fill, Save). Pairing is a real first step in this tool.
- Removed "Never stores category or PAN". The panel has a PAN field, so that claim is false for this tool.
- Removed "Never writes a CV file to your computer". The recording can't show whether that's true either way.
- Removed "Fills empty fields only". In this tool the CV overrides page values, which is a different rule.

## Footage

Usable from the current recording, cropped to the page area so the tab strip, URL bar and dock never show:
- 0:03 to 0:17 pairing (portal menu, code, panel, Pair extension)
- 0:20 to 0:47 reading two profiles, conflict list, Use page value
- 0:60 to 0:76 salary, education, Fill by hand notes, Already in Uhire

Missing. Re-record these 3 short clips (Chrome, one tab, Do Not Disturb on):
1. Click **Get attached CV** on a profile and let it finish reading (8 s).
2. A candidate who is **New to Uhire**: click **Save to Uhire** and show the success state (6 s).
3. **Open in Uhire** with the candidate page loaded. In the recording it stayed blank for 20 s (6 s).

## Need confirmation before render

- Is Get attached CV a click, or does the panel fetch the CV on its own?
- Is "Never clicks Call or WhatsApp" true in code? The recording only proves it for View phone number.
- Is Jatin the right owner for the outro?
