---
version: 1
slug: "src-pages-landingpage-tsx"
primary_target: "src/pages/LandingPage.tsx"
related_targets: ["src/features/landing","src/features/feed","src/pages/ArticlePage.tsx"]
---

# Landing page (/)

- **Scope and mode:** the public front page at `/`, in Persuade mode. The article page (`/articles/:slug`) and the shared article card follow the same world.
- **Audience:** the Arabic tech community, meaning developers and general tech readers, on phone and laptop equally.
- **Actions, in priority order:**
  1. Read: open an article.
  2. Engage from the card: like, save, share.
  3. Subscribe to the newsletter.
  4. Create an account (unlocks For you, likes, saves, comments).
- **Content:** real articles from `/api/v1/web/articles` (manual + RSS). Every RSS item credits its source. The lead is the editors' pick, else the newest. Empty blocks are hidden, never padded.
- **Constraints:** Arabic first (RTL) with an English toggle; Alexandria + Noto Naskh Arabic stay; no invented numbers; the wordmark stays in type until a logo exists.
- **Chosen direction (user, 2026-12-10):** the palette and mood of a vintage editorial news reader (cream, brown ink, burnt orange, olive) on the arrangement of a general news front page. It replaces "the tech conference programme", which the user rejected once built. References were supplied by the user; only mood and arrangement are taken.
- **Memorable moment:** the lead story over its own warm-printed cover, in one dark brown block with the newest headlines, on cream newsprint.
- **Unresolved:** the real logo, and dark mode (wanted later, as its own step).

## Direction contract

THESIS: a newspaper archive for Arabic tech reading; articles are clippings on cream paper, arranged like a working news front page.

OWN-WORLD: see DESIGN.md (palette, cards, covers, motion).

FIRST VIEWPORT: date line, masthead with search, section nav; a strip of four small stories; the dark lead block with the newest headlines beside it.

ORDER: lead → «لا يفوتك» + «الأكثر تفاعلًا» → For you → sections in a spread/pair rhythm → every article → newsletter.

FINISH: checked in the browser at 1440, 768 and 390, in Arabic and English, signed in and out. The separate finish review has not been run.
