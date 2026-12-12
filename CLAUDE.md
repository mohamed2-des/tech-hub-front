# front-tech_hub — Web Frontend Guide

React web frontend for the Laravel backend at **`C:\Users\Admin\Herd\tech_hub`**.
From this project you drive **both** sides: the frontend here, and the backend Web API there.

---

## 🔴 Before touching the backend

1. **Read `C:\Users\Admin\Herd\tech_hub\CLAUDE.md` first and follow it exactly.** It is the authoritative backend architecture guide (DDD layers, Core helpers, enums, Form Requests, migrations, DB protection).
2. Every new backend endpoint for this frontend goes in **`app/Domain/Web/{Module}/`** (ADR-005):
   - `app/Domain/Web/` — the web frontend API (this project's API)
   - `app/Domain/Core/` — shared code used by more than one consumer (Web, later Provider/User). Its current contents will be reworked by the team — don't move or refactor existing Core modules unless asked.
   - `app/Domain/Dashboard/` — Filament admin only
3. Inside a module the layering is exactly: Controller → Form Request → DTO → Service → Repository (`app/Models/`) → Resource → `responseSuccess`.
4. **Never** run `migrate:fresh`, `db:wipe`, `schema:fresh`, or full `db:seed` unless the user asks in that prompt.

5. Web routes live under **`/api/v1/web/...`** (decided by the user, 2026-11-29): a `Route::prefix('web')` group inside `v1` in `routes/api.php`. Existing Web modules: `Articles` (articles with category/lang/search filters, featured, show by slug, article-categories), `Newsletter` (subscribe), `Auth` (register, login, logout, me, email verify/resend, forgot/reset password, Google redirect/callback/exchange) and `Account` (profile + avatar, interests, delete), `Engagement` (like/bookmark an article, `GET /web/library`), `Comments` (list/create/edit/delete, one level of replies, report) and `Share` (`GET /s/{slug}` in `routes/web.php`: Open Graph page for link previews, redirects to the frontend; the Vite dev server proxies `/s/`). Pages `/faq` and `/contact` use the shared Core endpoints `GET /static/faqs` and `POST /static/contact-us` (throttled 5/min; each message rings the dashboard bell); sample questions: `php artisan db:seed --class=FaqSeeder`. RSS import: `php artisan articles:import-rss [--sync]`, scheduled hourly in `routes/console.php`.

---

## Stack

React 19 · TypeScript 7 (`erasableSyntaxOnly` → no TS `enum`) · Vite 8 · Tailwind 4 · React Router 7 · TanStack Query 5 · axios · oxlint.

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server on :5173 (proxies `/api` → `VITE_PROXY_TARGET`, default `http://tech_hub.test`) |
| `npm run build` | `tsc -b && vite build` — run it to type-check after changes |
| `npm run lint` | oxlint |

Alias: `@/` → `src/`.

---

## Structure

```
src/
├── api/
│   ├── client.ts         ← axios instance + typed get/post/put/patch/del/getPaginated
│   ├── endpoints.ts      ← every backend route (relative to /api/v1); 🔒 = auth:sanctum
│   ├── errors.ts         ← ApiError (status helpers), toApiError, getErrorMessage
│   ├── queryKeys.ts      ← central hierarchical React Query keys
│   ├── services/*.service.ts  ← one object per domain, thin wrappers over client helpers
│   └── index.ts          ← barrel
├── hooks/api/use*Api.ts  ← React Query hooks per domain (useQuery/useMutation)
├── features/auth/        ← AuthContext, AuthProvider, guards (ProtectedRoute, GuestRoute), auth form ui, UserMenu, VerifyBanner
├── types/
│   ├── api.ts            ← ApiResponse<T>, Pagination, Paginated<T>, LabeledValue, EmptyData
│   ├── enums.ts          ← mirrors of backend app/Enums as `as const` objects
│   ├── models.ts         ← backend Resource shapes
│   └── payloads.ts       ← request bodies
├── lib/                  ← env, locale (ar default, RTL), storage, formData, queryClient
├── layouts/ · pages/ · routes/router.tsx
```

---

## Adding an endpoint end-to-end (the usual task)

**Backend** (`tech_hub`, following its CLAUDE.md):
1. Check `app/Domain/Core/` for a service/DTO to reuse.
2. Build the module in `app/Domain/Web/{Module}/` (DTO, Request, Controller, Resource, Service); repository in `app/Models/{Model}/`.
3. Register the route in `routes/api.php` under `v1`, `auth:sanctum` if needed.
4. Lang keys in both `lang/en` and `lang/ar`.

**Frontend** (here), in this order:
1. `types/models.ts` (Resource shape) + `types/payloads.ts` (body) + `types/enums.ts` if a new enum appears.
2. `api/endpoints.ts` — add the path, mark 🔒 if authenticated.
3. `api/services/{domain}.service.ts` — thin function returning the envelope; export from `api/index.ts`.
4. `api/queryKeys.ts` — add keys for queries.
5. `hooks/api/use{Domain}Api.ts` — `useQuery` / `useMutation`; invalidate or `setQueryData` on success; export from `hooks/api/index.ts`.
6. `npm run build` to type-check.

---

## Contract with the backend (must stay in sync)

- Envelope: `{ status, message, data, pagination }`. `status: false` on 2xx is rejected as `ApiError` by the client.
- 422 returns **only the first error** in `message` — no per-field `errors` object.
- Every enum/status in a Resource is `{ id, name }` → type it as `LabeledValue`.
- Enums: plain `as const` objects + derived type (no TS `enum`). Comment which backend enum it mirrors.
- Multipart: use `toFormData()` (Laravel bracket conventions, booleans → 1/0).
- Locale: `Accept-Language` is sent automatically; default `ar` (RTL). Backend `users.lang`: 1 = ar, 2 = en.
- Auth (readers): email + password or Google. Register/login/Google exchange return `AuthSession { user, token, is_new }`; the Sanctum Bearer token (30 days) lives in localStorage (`tech_hub.token`); 401 clears it and fires `api:unauthorized`.
- Google: a full-page link to `/api/v1/web/auth/google/redirect`; the API callback sends the browser to `/auth/google/callback?code=…` (single use, 60 s) and the page exchanges the code. The token never appears in a URL.
- Email links land on the frontend: `/verify-email?id&hash&expires&signature` (posted back to the API) and `/reset-password?token&email`.
- Unverified readers can sign in and read; interactions use the backend `verified` middleware (403 + message) and `active` (suspended readers: 403). Suspending a reader revokes their tokens.
- `viewer` on every article (lists and details) is `{ liked, bookmarked }` for a signed-in reader (the routes read the optional Bearer token) and `null` for guests. Like/bookmark hooks patch every cached copy of the article optimistically and roll back on error.
- `GET /web/articles?sort=popular` orders by likes then comments (default `latest`).
- `/` is the front page; `/?category=`, `/?feed=for-you` and `/?feed=all` open one list by itself. `ScrollRestoration` + `useHashScroll` (MainLayout) own scrolling. Look and layout: `DESIGN.md`.
- Night mode: `data-theme="dark"` on `<html>` re-values the colour tokens in `src/index.css`; `src/lib/theme.ts` (`useTheme`) owns it. Use tokens only; the `dark:` variant is for exceptions.

---

## PWA and offline

- `vite-plugin-pwa` (`injectManifest`), handwritten worker in `sw/sw.ts` (own `tsconfig.sw.json`, WebWorker lib). It only runs in the build: test with `npm run build && npm run preview` (port 4173, same proxy as dev).
- The worker precaches the app shell and fonts, serves `index.html` for navigations (not `/api`, `/s/`, `/storage`, `/admin`) and **never caches API responses**. Images go to the network; offline it serves covers from the `th-saved-covers` cache.
- Offline reading = an explicit store of the reader's library: `src/lib/offline/savedArticles.ts` (IndexedDB `tech_hub_offline`, latest 50 saves). `scheduleLibrarySync(userId)` runs on start, on reconnect and after save/unsave; `clearSavedArticles()` runs with `clearSession` (sign-out, 401, account deletion). Copies are wiped when another reader signs in.
- UI pieces: `features/offline/` (`useOnlineStatus`, `OfflineBand`, `OfflineNotice`, `OfflineSync`, `useSavedArticles`). Queries pause offline (`fetchStatus: 'paused'`), so offline branches check that, not only `isError`.
- The last profile is kept in localStorage (`tech_hub.profile`) so a signed-in reader stays signed in when the app opens offline.
- Icons: replace `public/pwa-icon.svg`, then `npx pwa-assets-generator`.

---

## Code rules

- Match the existing pattern of sibling files before inventing a new one.
- Components never call axios directly — always service → hook.
- No query keys inline in components — always `queryKeys`.
- Typed everything; no `any`.
- No drive-by refactors outside the request.

---

## Second Brain (Notion)

Architecture notes live in Notion, page **tech-hub** (`426f1c64-67df-808f-97fe-ec5f9c217b85`). Notion MCP is configured globally.

| Page | ID |
|---|---|
| 📋 Domain Modules | `426f1c64-67df-81cc-98b8-c7a15d7e4d72` |
| └ 🌐 Web — module table | `426f1c64-67df-811a-9b35-d79279fce6af` |
| 📐 Architecture Decisions | `426f1c64-67df-81b7-8d40-ff8694772c3d` |
| 🔧 Core Helpers Reference | `426f1c64-67df-8114-a4d4-d31c0591933b` |
| 💻 Frontend (front-tech_hub) | `426f1c64-67df-8147-91ea-da56fea8a1d7` |

Sync rules:
- New Web module built → add a row on the 🌐 Web page.
- New architecture decision → new ADR page under Architecture Decisions.
- Always read a page before editing it. When using `replace_content` on a parent, keep its `<page url="...">` lines or child pages are dropped.
- To create a sub-page: `API-update-page-markdown` on the parent with `<page>Title</page>` (`API-post-page` returns 403 for this integration).
