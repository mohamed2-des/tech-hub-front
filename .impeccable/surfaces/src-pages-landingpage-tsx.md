---
version: 1
slug: "src-pages-landingpage-tsx"
primary_target: "src/pages/LandingPage.tsx"
related_targets: ["src/features/landing"]
---

# Landing page (/)

- **Scope and mode:** the public front page at `/`, in Persuade mode.
- **Audience:** the Arabic tech community, meaning developers and general tech readers.
- **Actions, in priority order:**
  1. Read: open an article.
  2. Subscribe to the newsletter.
  3. Create an account.
- **Content:** real articles from `/api/v1/web/articles` (manual + RSS) since 2026-12-01; the demo set is gone. Every RSS item credits its source.
- **Constraints:**
  - Arabic first (RTL) with an English toggle.
  - No invented numbers or testimonials.
  - The logo file is still pending, so the wordmark is set in type for now.
- **Chosen direction:** pinned by the user on 2026-11-29: Medium.com visual style (replaces the earlier broadsheet edition). See DESIGN.md.
- **Memorable moment:** a calm Medium-style home: serif welcome, then a single reading feed with category tabs beside team picks, topic pills and the newsletter card.
- **Unresolved:** what an account unlocks; the real logo.

## Direction contract (superseded 2026-11-29 by the Medium pin; kept for history)

THESIS: Tech Hub's front page is an edition, not a feed. A ruled, multi-column front page with a dominant lead story replaces the blog template of a hero over equal cards. Curation and aggregation are shown side by side.

OWN-WORLD:
- Grounds and colour: cool white page `#fbfbfa` with ink `#0f1115`. One committed cobalt `#2340d8` owns whole regions: the masthead band, the wire column and the newsletter band. Never scattered accents.
- Rules: hairline column rules and heavy 4px section rules in ink.
- Type: Alexandria (heavy) for display and UI, Noto Naskh Arabic for excerpts and body.
- Category marks are set as type labels, not coloured chips.
- Images are cropped hard into the grid.

STORY: The visitor understands that this is Arabic tech journalism plus the best of the web, believes it because every item is credited, and reads the lead story, subscribes, then signs up.

FIRST VIEWPORT:
- Masthead: wordmark, the edition date and the section nav, with language and subscribe at the far end.
- Below it, a three-column edition:
  - The start column holds the lead story: a 64px headline, a Naskh excerpt, a byline and the primary «اقرأ المقال» button.
  - The centre column is the cobalt wire «الآن في الويب التقني», five numbered items, each with its source.
  - The end column is the tutorials desk, three items.

FORM: an editorial broadsheet front page. Position: chosen from the safer register lineup, number 1 of 2 plus canon. Seed reference: seed:d0e57ebdacde5e1b.
- Signature interaction: an ink-sweep underline on headlines, and wire numbers turning to ink on hover.
- Motion grammar: column rules draw in once on load, under 600ms, and are static when reduced motion is set.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
