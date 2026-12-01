---
name: Tech Hub
description: Arabic-first tech reading, set in the manner of Medium — a quiet white page where the story leads.
colors:
  paper: "#ffffff"
  wash: "#f9f9f9"
  hero: "#f7f4ed"
  ink: "#242424"
  ink-soft: "#6b6b6b"
  rule: "#f2f2f2"
  rule-strong: "#e5e5e5"
  pill: "#f2f2f2"
  button: "#191919"
  accent: "#1a8917"
  accent-deep: "#156d12"
  newsletter: "#e6f2e5"
typography:
  wordmark: { fontFamily: "Noto Naskh Arabic, Charter, Georgia, serif", fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.02em" }
  hero: { fontFamily: "Noto Naskh Arabic, Charter, Georgia, serif", fontSize: "clamp(2.75rem, 7vw, 5.5rem)", fontWeight: 700, lineHeight: 1.15 }
  article-title: { fontFamily: "Alexandria, sans-serif", fontSize: "clamp(1.85rem, 4.5vw, 2.625rem)", fontWeight: 700, lineHeight: 1.35 }
  story-title: { fontFamily: "Alexandria, sans-serif", fontSize: "1.5rem", fontWeight: 700, lineHeight: 1.45 }
  excerpt: { fontFamily: "Noto Naskh Arabic, serif", fontSize: "1rem", lineHeight: 1.75 }
  body: { fontFamily: "Noto Naskh Arabic, serif", fontSize: "1.25rem", lineHeight: 2 }
  label: { fontFamily: "Alexandria, sans-serif", fontSize: "0.8125rem", fontWeight: 400 }
rounded:
  pill: "9999px"
  panel: "6px"
spacing:
  gutter-mobile: "20px"
  gutter-desktop: "40px"
  reading-column: "680px"
  sidebar: "352px"
---

# Design System: Tech Hub

## Overview

**North Star: "The story leads."** The user pinned Medium.com's visual style (2026-11-29). White page, near-black ink, hairline greys, pill controls, one serif voice for the brand and for reading, one sans for titles and UI. It replaces the earlier "Today's Edition" broadsheet world.

## Layout
- Sticky white header (72px) closed by a 1px ink rule: serif wordmark at the start; a search icon (authored magnifier, 1.75 stroke), language, newsletter link and and, for guests, a "sign in" text link + a black "create account" pill (signed-in readers get their avatar instead). Wordmark and pill never wrap.
- Landing: a warm `#f7f4ed` hero (big serif line, tagline, black "start reading" pill) closed by an ink rule, then an 84rem container split into a 680px feed column and a 22rem sticky sidebar with a hairline start border. Below 1024px the sidebar stacks after the feed.
- Article: a single 680px column.
- Auth pages (`/login`, `/register`, `/forgot-password`, `/reset-password`, `/verify-email`, `/welcome/interests`): one centred 26rem column — serif title, a one-line lead, then the form.
- Account (`/account`): a 680px column of sections divided by hairlines (profile, language, interests, delete).
- Search (`/search`): a single 680px column — title, a grey pill search field, then the result count and the language control over the story list.

## Components
- **Feed tabs:** a sticky row of text buttons over a hairline; the active tab gets a 1px ink underline. Order: **For you · All · categories** (Medium's order). Signed-in readers who follow sections open on For you, everyone else on All. The language control sits at the end of the same bar.
- **For you invitations:** when the tab cannot list stories, a serif line + one grey sentence + a black pill take the list's place — for guests "create account" (with a "sign in" text link), for readers without interests "pick sections". No card or panel background.
- **Language control:** a grey pill holding three options (all languages · العربية · English, each name in its own language); the active one is a white pill. Filters live in the URL (`?category=&lang=&q=`).
- **Load more:** a secondary outline pill centred under the list; it reads "loading…" while fetching and disappears on the last page. Loading uses skeleton rows in the story-row rhythm (pulse only when motion is allowed); errors offer a retry outline pill.
- **Story row:** author line (round monogram avatar, author or source, · category), bold sans title, 2-line serif excerpt, then date · reading time (or "summary" for RSS items). A cover thumbnail sits at the end only when one exists. Rows are divided by `rule` hairlines.
- **Sidebar:** team picks (featured articles) (small rows), recommended topics as grey pills (black when active, same filter as the tabs), and the newsletter card on a soft green panel with a rounded field and a black pill.
- **Article prose (Markdown):** headings switch to the sans UI voice; lists, an ink-bar blockquote (italic only in English), tables that scroll inside the column. Code is always LTR in the platform monospace: inline code on a `pill` chip, blocks on `wash` with a hairline border and 6px radius, highlighted with a quiet light set (red keywords, navy strings, violet functions, blue literals, brown types, `ink-soft` comments), every token ≥4.5:1.
- **Auth forms:** labels above pill fields (44px, hairline border, green focus ring, red border when invalid); passwords stay LTR with an eye toggle inside the pill. A full-width black pill submits; "Continue with Google" is a full-width outline pill with Google's own "G" mark, above an "or" hairline. One message panel per form: red tint for alerts, the newsletter green for confirmations.
- **Reader avatar & menu:** the reader's picture, or their initial on an ink circle. It opens a small hairline panel (name + email, "your account", "sign out"); Escape and outside clicks close it.
- **Unverified banner:** a `wash` band under the masthead with one line, an underlined "resend" action (60s countdown after use) and a dismiss ×; hidden for the session once dismissed.
- **Offline band:** the same `wash` band, above the unverified banner, while the browser is offline: "You're offline." plus an underlined link to My Library for signed-in readers. No dismiss: it leaves when the connection returns.
- **Offline states:** feed and search lists show one soft line and a pill link to My Library instead of skeletons. An article read from the device carries a small `ink-soft` note under the byline ("A copy saved on this device"); its action bars and comments are hidden, since they need the network. The library offline lists the device copies with no remove control.
- **App icon (temporary):** white serif "TH" on an ink square (`public/pwa-icon.svg`), until a real logo exists. Regenerate the PNGs with `npx pwa-assets-generator`.
- **Interest pills:** the topic-pill look, toggling; followed sections turn black with a check.
- **Destructive action:** a red-outline pill reveals an inline confirm form (password, or the email for Google-only accounts) with a solid red submit — no modal.
- **Article action bar:** between two `rule` hairlines, under the byline and again at the article's end — heart + count and comment bubble + count on the start side, save mark and share on the end side. Icons are authored (1.75 stroke), `ink-soft` at rest, `ink` (filled) when liked/saved. Counts hide at 0. Guests are sent to sign in; unconfirmed readers get one grey line instead of the action.
- **Share:** the system share sheet on touch devices; elsewhere a small hairline panel (copy link → "copied", X, LinkedIn, WhatsApp, Telegram). Shared links use `/s/{slug}`, the API's Open Graph page.
- **Comments:** heading with the count, then the composer (a 6px-radius textarea + small black pill) or, for guests / unconfirmed readers, one line on `wash`. Each comment: reader avatar, name, relative time, "edited"; serif body with line breaks kept and `dir="auto"`; text actions (reply · edit · delete · report). Replies are indented once behind a hairline on the start side. Deleting asks inline on a pale-red strip; reporting opens an inline hairline form (reason radios + optional note) and ends with a green thank-you. No modals.
- **Story rows:** the meta line adds a small heart and bubble with counts when above 0.
- **My Library (`/library`):** the story list with a filled save mark at the end of each row to remove it.
- **Buttons:** black (`button`) pills; the secondary variant is a 1px ink outline pill.
- **Avatars:** ink circle with "T" for the team; grey circle with the source's initial for RSS items.

## Rules
- Green (`accent`) is used only for interaction: focus ring, caret, inline source links, success text. It never fills regions.
- Every RSS item credits its source in the author line, and the article page links back to it.
- No shadows. Rounded corners only on pills (full) and panels (6px).
- Reading text is serif (Noto Naskh Arabic) at 1.25rem/2 in Arabic, 1.6 in English.
