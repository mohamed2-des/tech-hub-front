---
name: Tech Hub
description: Arabic-first tech reading on a news front-page layout — Concept A: soft off-white, slate text, the logo's blue.
colors:
  ground: "#f7f8fb"
  paper: "#ffffff"
  wash: "#eef1f7"
  ink: "#1f2433"
  ink-soft: "#4a5270"
  rule: "#e3e7f0"
  rule-strong: "#cfd5e2"
  pill: "#e9edf5"
  button: "#1e6fe8"
  button-deep: "#1858ba"
  accent: "#1a64d4"
  accent-deep: "#1550ab"
  teal: "#0b7a6e"
  signal: "#d63b4c"
  ok: "#0b6b52"
  board: "#1a1d23"
  board-soft: "#a0a7b4"
  board-accent: "#5aa9ff"
typography:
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

**Concept A (chosen by the user on 2026-12-12).** A soft off-white page and dark slate text instead of black, white surfaces, and the logo's blue for actions, links and the current place. Night: soft dark slate, never pure black or white. It replaces the cream/brown "clipping archive" palette; the front-page layout below stays.

**Logo:** the user's mark (two white bars around a ringed teal dot on a blue rounded square) is drawn as SVG in `LogoMark` (`features/landing/parts.tsx`), `public/pwa-icon.svg` and the dashboard's `resources/views/filament/brand.blade.php`. Never redraw it. Beside it, the "TechHub" wordmark (final logo, idea 5a) is a traced SVG (`features/landing/wordmark.ts`, same paths in the dashboard brand): the same in Arabic and English, never translated, and the mark-then-name lockup is never mirrored. Colours from the logo sheet: "Tech" `#0d112b` / "Hub" `#1e6fe8` by day, `#e3e6eb` / `#5aa9ff` at night and on the dark footer.

## Colour
- `ground` is the page; `paper` is every card; `board` is the one dark region (the lead block, picture-card feet, the footer). Text on dark or coloured fills is `cream`.
- `button`/`action` (the logo blue) fill the main actions; `accent` (one step deeper, 4.5:1 on the page) is for links, the current section, rank numerals and focus. `teal`: who wrote it. `signal` (red): liked and saved. `alert`: errors. `ok`: confirmations.
- The newsletter link in the masthead is a soft blue pill with an envelope (`bg-accent/10`), so it reads as an action beside the solid "create account" button. The date line carries the date and a live clock that ticks every second.
- **Section colours** (`src/features/article/track.ts`): six earthy colours, one per category by id. They appear on the section chip, on the section name in the top strip, and as the panel of an article with no cover.
- **Covers** show in full colour; at night they are dimmed slightly and brighten on hover or focus.

## Night mode
Same archive, lamp low. Set by `data-theme="dark"` on `<html>`: the reader's choice (moon / sun button in the date line, kept in localStorage) or the device's setting until they choose. An inline script in `index.html` sets it before the first paint; `src/lib/theme.ts` owns it afterwards. The Filament dashboard uses the same values (`resources/css/filament/admin-theme.css` in tech_hub): change both together.

| Token | Night | Token | Night |
|---|---|---|---|
| ground | `#121418` | button, action | `#2563c9` |
| paper, board | `#1a1d23` | button-deep, action-deep (hover) | `#1f56b0` |
| wash | `#20242b` | accent | `#5aa9ff` |
| ink | `#e3e6eb` | accent-deep (hover) | `#8cc4ff` |
| cream | `#f1f4f8` | teal | `#4fd1c1` |
| ink-soft | `#a0a7b4` | signal | `#f27583` |
| rule | `#2a2f38` | alert | `#f28b8b` |
| rule-strong | `#3a414d` | alert-fill | `#b73441` |

- **Nothing glares at night:** fills use a deeper blue; the bright `#5aa9ff` is for text, marks and focus only.
- `accent` is never a fill behind text; invitations use `action`.
- Section chips keep their colour (six cool-friendly colours in `track.ts`, each ≥4.5:1 with white); a section's name as text (`.text-track`) is lightened at night. Covers are dimmed slightly.

## Layout
- **Header:** a date line (date and live clock · most engaged article), the sticky masthead (logo, search field, colour mode, language, newsletter, account), laid out left-to-right in both languages so the logo always sits on the left (its texts, the search field and the account menu still read in the page's language), then the section nav with a blue underline on the current one. On phones the search field becomes an icon and the nav scrolls.
- **Front page (`/`):** a strip of four small stories from different sections → the lead over its own cover with «آخر ما نُشر» in the same dark block → «لا يفوتك» (one tall picture card + four small) beside «الأكثر تفاعلًا» (ranked 1–5) → For you → the sections → every article → the newsletter panel. `arrange.ts` shares out the newest 30 so the top blocks never repeat an article.
- **Sections** repeat a rhythm of three: one spread (large picture card + three lines), then two side by side (a card over two lines).
- **A list by itself:** `/?category=…`, `/?feed=for-you`, `/?feed=all`: title, language control, card grid.
- **Article:** centred title, standfirst, short blue rule, byline; the cover in a paper frame; the body on a paper sheet; then more from the same section. English bodies open with a blue drop cap (Arabic letters join, so Arabic has none).
- Auth pages: one centred 26rem column. Account: a 680px column of sections divided by hairlines. Search and library: the card grid, full width.

## Components
- **Article card (`ArticleCard`):** a paper card with the cover inset 8px inside it, the section chip on the cover, title, two-line excerpt, source in teal + date, then the actions under a hairline. A soft shadow on hover.
- **Picture card (`PictureCard`):** the cover fills the card and the title sits on a dark foot. Small ones keep the picture in the upper 60% and a deeper foot, because some covers are pictures of text.
- **Story line (`StoryLine`):** small cover, title, date; ranked lists lead with the number.
- Cards never clip their overflow (the share menu opens past the edge); the whole card opens the article through a link stretched from its title, with the controls above it.
- **Card actions:** heart + count and bubble + count at the start, save and share at the end. Counts hide at 0.
- **Newsletter panel:** `wash`, a drawn envelope, a pill field and a blue pill.
- **Language control:** a `pill` track holding three options (each name in its own language), the active one on `paper`. Filters live in the URL.
- **Load more:** a secondary outline pill centred under the grid. Loading uses card skeletons; errors offer a retry pill.
- **For you invitation:** a paper card with one line and a blue pill: "create account" for guests, "pick sections" for readers without any.
- **Article prose (Markdown):** headings switch to the sans UI voice; lists, an ink-bar blockquote (italic only in English), tables that scroll inside the column. Code is always LTR in the platform monospace: inline code on a `pill` chip, blocks on `wash` with a hairline border and 6px radius, highlighted with a quiet light set (red keywords, navy strings, violet functions, blue literals, brown types, `ink-soft` comments), every token ≥4.5:1.
- **Auth forms:** labels above pill fields (44px, hairline border, blue focus ring, red border when invalid); passwords stay LTR with an eye toggle inside the pill. A full-width blue pill submits; "Continue with Google" is a full-width outline pill with Google's own "G" mark, above an "or" hairline. One message panel per form: red tint for alerts, `ok-wash` for confirmations.
- **Reader avatar & menu:** the reader's picture, or their initial on an ink circle. It opens a small hairline panel (name + email, "your account", "sign out"); Escape and outside clicks close it.
- **Unverified banner:** a `wash` band under the masthead with one line, an underlined "resend" action (60s countdown after use) and a dismiss ×; hidden for the session once dismissed.
- **Offline band:** the same `wash` band, above the unverified banner, while the browser is offline: "You're offline." plus an underlined link to My Library for signed-in readers. No dismiss: it leaves when the connection returns.
- **Offline states:** lists show one soft line and a pill link to My Library instead of skeletons, and the top of the front page is left out. An article read from the device carries a small `ink-soft` note above its body ("A copy saved on this device"); its action bars and comments are hidden. The library offline lists the device copies as cards without actions.
- **App icon:** the logo mark (`public/pwa-icon.svg`); padded icons sit on the logo blue. Regenerate the PNGs with `npx pwa-assets-generator`.
- **Interest pills:** toggling pills; followed sections turn blue with a check.
- **Destructive action:** a red-outline pill reveals an inline confirm form (password, or the email for Google-only accounts) with a solid red submit — no modal.
- **Article action bar:** between two `rule` hairlines, under the byline and again at the article's end — heart + count and comment bubble + count on the start side, save mark and share on the end side. Icons are authored (1.75 stroke), `ink-soft` at rest, `signal` (filled) when liked/saved. Counts hide at 0. Guests are sent to sign in; unconfirmed readers get one grey line instead of the action.
- **Share:** the system share sheet on touch devices; elsewhere a small hairline panel (copy link → "copied", X, LinkedIn, WhatsApp, Telegram). Shared links use `/s/{slug}`, the API's Open Graph page.
- **Comments:** heading with the count, then the composer (a 10px-radius textarea + small blue pill) or, for guests / unconfirmed readers, one line on `wash`. Each comment: reader avatar, name, relative time, "edited"; serif body with line breaks kept and `dir="auto"`; text actions (reply · edit · delete · report). Replies are indented once behind a hairline on the start side. Deleting asks inline on a pale-red strip; reporting opens an inline hairline form (reason radios + optional note) and ends with a green thank-you. No modals.

## Motion
One authored moment: the lead cover wipes in from the edge where reading starts (560ms, `.lead-wipe`), still under reduced motion. Covers warming to full colour is the only hover effect besides the card shadow.

## Rules
- Titles and UI are Alexandria; excerpts, standfirsts and reading text are Noto Naskh Arabic.
- Every RSS item credits its source, and its article page links back to it.
- Text in the article's own language keeps its own direction (`textLangProps` + `text-start`), whatever the page's.
- No label above a heading, no emoji as icons; icons are drawn at 1.75 stroke.
- Colours in components are always tokens, never hex values, so both modes follow. Text on a dark fill is `cream`, never `paper` (a surface, which turns dark at night).
