---
name: Tech Hub
description: Arabic-first tech reading as a clipping archive — cream newsprint, brown ink, burnt orange, laid out like a news front page.
colors:
  ground: "#f6efe2"
  paper: "#fdf9f0"
  wash: "#efe5d3"
  ink: "#35211a"
  ink-soft: "#6b5646"
  rule: "#e6dac4"
  rule-strong: "#d3c2a5"
  pill: "#ebdfca"
  button: "#35211a"
  button-deep: "#1f120c"
  accent: "#a94a1b"
  accent-deep: "#853711"
  olive: "#56622f"
  signal: "#8f2c28"
  signal-deep: "#6f1f1c"
  ok-wash: "#e7e9cf"
  ok: "#434f22"
  board: "#2a1911"
  board-soft: "#cdbba2"
typography:
  wordmark: { fontFamily: "Alexandria, sans-serif", fontSize: "1.9rem", fontWeight: 700, letterSpacing: "-0.03em" }
  lead-title: { fontFamily: "Alexandria, sans-serif", fontSize: "clamp(1.75rem, 3.6vw, 2.875rem)", fontWeight: 700, lineHeight: 1.35 }
  article-title: { fontFamily: "Alexandria, sans-serif", fontSize: "clamp(1.9rem, 4.4vw, 3rem)", fontWeight: 700, lineHeight: 1.35 }
  section-title: { fontFamily: "Alexandria, sans-serif", fontSize: "clamp(1.35rem, 2.4vw, 1.75rem)", fontWeight: 700 }
  card-title: { fontFamily: "Alexandria, sans-serif", fontSize: "1.125rem", fontWeight: 700, lineHeight: 1.55 }
  excerpt: { fontFamily: "Noto Naskh Arabic, serif", fontSize: "1rem", lineHeight: 1.75 }
  body: { fontFamily: "Noto Naskh Arabic, serif", fontSize: "1.25rem", lineHeight: 2 }
  label: { fontFamily: "Alexandria, sans-serif", fontSize: "0.8125rem", fontWeight: 400 }
rounded:
  pill: "9999px"
  card: "14px"
  panel: "10px"
  picture: "8px"
spacing:
  gutter-mobile: "20px"
  gutter-desktop: "40px"
  page: "1280px"
  reading-sheet: "832px"
---

# Design System: Tech Hub

## Overview

**North Star: "The clipping archive."** Chosen by the user on 2026-12-10 from two references: the colour and mood of a vintage editorial news reader, and the front-page arrangement of a general news site. Only the mood and the arrangement are taken; names, marks and content are our own. It replaces the Medium-style page and the short-lived vermilion programme.

## Colour
- `ground` is the page; `paper` is every card; `board` is the one dark region (the lead block, picture-card feet, the footer). Light text on dark is `paper` or `board-soft`, never pure white.
- `accent` (burnt orange): the primary action, links that lead on, the current section, rank numerals. `olive`: who wrote it. `signal` (maroon): liked and saved, and errors. `ok`: confirmations.
- **Section colours** (`src/features/article/track.ts`): six earthy colours, one per category by id. They appear on the section chip, on the section name in the top strip, and as the panel of an article with no cover.
- **Covers** are printed warm and slightly faded (`.cover-print`) and regain full colour on hover or focus.

## Layout
- **Header:** a date line (date · most engaged article · language), the sticky masthead (wordmark, search field, newsletter, account), then the section nav with an orange underline on the current one. On phones the search field becomes an icon and the nav scrolls.
- **Front page (`/`):** a strip of four small stories from different sections → the lead over its own cover with «آخر ما نُشر» in the same dark block → «لا يفوتك» (one tall picture card + four small) beside «الأكثر تفاعلًا» (ranked 1–5) → For you → the sections → every article → the newsletter panel. `arrange.ts` shares out the newest 30 so the top blocks never repeat an article.
- **Sections** repeat a rhythm of three: one spread (large picture card + three lines), then two side by side (a card over two lines).
- **A list by itself:** `/?category=…`, `/?feed=for-you`, `/?feed=all`: title, language control, card grid.
- **Article:** centred title, standfirst, short orange rule, byline; the cover in a paper frame; the body on a paper sheet; then more from the same section. English bodies open with an orange drop cap (Arabic letters join, so Arabic has none).
- Auth pages: one centred 26rem column. Account: a 680px column of sections divided by hairlines. Search and library: the card grid, full width.

## Components
- **Clipping card (`ArticleCard`):** a paper card with the cover inset 8px inside it, the section chip on the cover, title, two-line excerpt, source in olive + date, then the actions under a hairline. A soft shadow on hover.
- **Picture card (`PictureCard`):** the cover fills the card and the title sits on a dark foot. Small ones keep the picture in the upper 60% and a deeper foot, because some covers are pictures of text.
- **Story line (`StoryLine`):** small cover, title, date; ranked lists lead with the number.
- Cards never clip their overflow (the share menu opens past the edge); the whole card opens the article through a link stretched from its title, with the controls above it.
- **Card actions:** heart + count and bubble + count at the start, save and share at the end. Counts hide at 0.
- **Newsletter panel:** `wash`, a drawn envelope, a pill field and an orange pill.
- **Language control:** a `pill` track holding three options (each name in its own language), the active one on `paper`. Filters live in the URL.
- **Load more:** a secondary outline pill centred under the grid. Loading uses card skeletons; errors offer a retry pill.
- **For you invitation:** a paper card with one line and an orange pill: "create account" for guests, "pick sections" for readers without any.
- **Article prose (Markdown):** headings switch to the sans UI voice; lists, an ink-bar blockquote (italic only in English), tables that scroll inside the column. Code is always LTR in the platform monospace: inline code on a `pill` chip, blocks on `wash` with a hairline border and 6px radius, highlighted with a quiet light set (red keywords, navy strings, violet functions, blue literals, brown types, `ink-soft` comments), every token ≥4.5:1.
- **Auth forms:** labels above pill fields (44px, hairline border, orange focus ring, red border when invalid); passwords stay LTR with an eye toggle inside the pill. A full-width brown pill submits; "Continue with Google" is a full-width outline pill with Google's own "G" mark, above an "or" hairline. One message panel per form: red tint for alerts, `ok-wash` for confirmations.
- **Reader avatar & menu:** the reader's picture, or their initial on an ink circle. It opens a small hairline panel (name + email, "your account", "sign out"); Escape and outside clicks close it.
- **Unverified banner:** a `wash` band under the masthead with one line, an underlined "resend" action (60s countdown after use) and a dismiss ×; hidden for the session once dismissed.
- **Offline band:** the same `wash` band, above the unverified banner, while the browser is offline: "You're offline." plus an underlined link to My Library for signed-in readers. No dismiss: it leaves when the connection returns.
- **Offline states:** lists show one soft line and a pill link to My Library instead of skeletons, and the top of the front page is left out. An article read from the device carries a small `ink-soft` note above its body ("A copy saved on this device"); its action bars and comments are hidden. The library offline lists the device copies as cards without actions.
- **App icon (temporary):** cream serif "TH" on brown (`public/pwa-icon.svg`), until a real logo exists. Regenerate the PNGs with `npx pwa-assets-generator`.
- **Interest pills:** toggling pills; followed sections turn brown with a check.
- **Destructive action:** a red-outline pill reveals an inline confirm form (password, or the email for Google-only accounts) with a solid red submit — no modal.
- **Article action bar:** between two `rule` hairlines, under the byline and again at the article's end — heart + count and comment bubble + count on the start side, save mark and share on the end side. Icons are authored (1.75 stroke), `ink-soft` at rest, `signal` (filled) when liked/saved. Counts hide at 0. Guests are sent to sign in; unconfirmed readers get one grey line instead of the action.
- **Share:** the system share sheet on touch devices; elsewhere a small hairline panel (copy link → "copied", X, LinkedIn, WhatsApp, Telegram). Shared links use `/s/{slug}`, the API's Open Graph page.
- **Comments:** heading with the count, then the composer (a 10px-radius textarea + small brown pill) or, for guests / unconfirmed readers, one line on `wash`. Each comment: reader avatar, name, relative time, "edited"; serif body with line breaks kept and `dir="auto"`; text actions (reply · edit · delete · report). Replies are indented once behind a hairline on the start side. Deleting asks inline on a pale-red strip; reporting opens an inline hairline form (reason radios + optional note) and ends with a green thank-you. No modals.

## Motion
One authored moment: the lead cover wipes in from the edge where reading starts (560ms, `.lead-wipe`), still under reduced motion. Covers warming to full colour is the only hover effect besides the card shadow.

## Rules
- Titles and UI are Alexandria; excerpts, standfirsts and reading text are Noto Naskh Arabic.
- Every RSS item credits its source, and its article page links back to it.
- Text in the article's own language keeps its own direction (`textLangProps` + `text-start`), whatever the page's.
- No label above a heading, no emoji as icons; icons are drawn at 1.75 stroke.
- Dark mode is wanted later, as its own step.
