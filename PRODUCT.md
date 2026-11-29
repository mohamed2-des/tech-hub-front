# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The Arabic-speaking tech community. Two overlapping groups:

- **Developers** looking for tutorials and in-depth technical articles (web, backend, AI and similar topics).
- **General tech readers** following news, reviews and opinion pieces.

They come to read first. Some of them go on to subscribe to the newsletter, and a smaller share create an account.

## Product Purpose

Tech Hub is a tech blog for the Arabic tech community. It brings two kinds of content into one place:

- Articles the team writes and publishes by hand.
- Articles pulled automatically from RSS feeds of tech sites.

Success means visitors read, come back, and subscribe to the newsletter.

## Positioning

- Arabic-first. English is the second language.
- Curated articles written by the team sit alongside articles gathered from the wider tech web. Every gathered article credits its original source and links back to it.

## Operating Context

- **Admin side:** the team manages articles, categories and RSS feeds from the Filament admin panel (backend at `C:\Users\Admin\Herd\tech_hub`).
- **Imports:** RSS items are brought in on a schedule. Only the title, summary, image, date and source link are stored; the full text is not republished.
- **Readers:** they use the web on desktop and mobile.

## Capabilities and Constraints

- **Content types:** developer tutorials, plus general tech news, reviews and opinion.
- **Sources:**
  - Manual articles, written in both languages.
  - RSS-imported articles, mostly in English, shown as a summary with a link to the source.
- **Authoring:** community members do not write. Publishing is done by the team only.
- **Visitor actions, in priority order:**
  1. Read articles.
  2. Subscribe to the newsletter.
  3. Create an account, using the existing phone + OTP login. Saudi numbers only.
- **Languages:** Arabic (RTL, the default) and English (LTR). Every interface string exists in both.
- **API:** the web API lives under `/api/v1/web/...`.
- **Not decided yet:** what an account unlocks beyond the newsletter (saving articles, comments, and so on).

## Brand Commitments

- The name **Tech Hub** is final.
- The final logo exists. The user still has to send the file.
- Arabic copy is written in plain Modern Standard Arabic (فصحى مبسّطة) across interface text and articles, not in a dialect. The user confirmed this for a professional editorial voice.

## Evidence on Hand

- No real reader numbers, article counts, testimonials or press coverage exist yet. None may be invented.
- Demo articles used before the backend module exists must be clearly marked as synthetic.

## Product Principles

1. **Reading comes first.** Every surface should get the visitor to a worthwhile article quickly.
2. **Credit the source.** Imported content always shows where it came from and links back to it.
3. **Arabic is not a translation.** Arabic layout, type and copy are designed first, not mirrored from English.
4. **Earn the email.** Ask for a subscription only after showing value.

## Accessibility & Inclusion

- Full RTL and LTR support, with correct `dir` and `lang` on the document and on mixed-direction content (English code or terms inside Arabic text).
- Readable body text on both desktop and mobile.
