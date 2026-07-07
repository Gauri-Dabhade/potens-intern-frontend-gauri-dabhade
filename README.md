<<<<<<< HEAD
# Nagar Sahayak — Civic Issue Reporter

A 3-screen, mobile-first, bilingual (English + Hindi) PWA for reporting civic
issues (potholes, garbage, broken streetlights, etc.). Built for the Potens
frontend internship assignment (Q1).

## How to run

```bash
npm install
npm run dev       # local dev server, usually http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # serve the production build locally to test PWA install
```

The PWA (manifest + service worker) only fully activates on the **production
build** (`npm run build && npm run preview`), not on `npm run dev` — this is
normal Vite/Workbox behaviour, not a bug. To test "Add to Home Screen" and
offline caching, always use `preview`, not `dev`.

To test Slow-3G behaviour: open Chrome DevTools → Network tab → set
throttling to "Slow 3G" → reload.

## Design decisions

- **Motion:** screen transitions fade+slide in (0.32s), category cards enter with a
  short stagger, the voice button shows real expanding "listening" rings
  instead of a static dot, the top bar has a slow ambient gradient shimmer,
  and the confirmation ticket gets a one-time diagonal shine sweep right
  after the stamp lands. All durations are quick (300ms–1.1s) and one-shot
  or slow-looping — nothing bounces or loops attention-grabbingly. Every
  animation is neutralised by the `prefers-reduced-motion` media query in
  `src/index.css`.
- **No webfont download.** The whole app uses the system font stack
  (`-apple-system, Segoe UI, Roboto, Noto Sans, Noto Sans Devanagari`). This
  was a deliberate trade against a "nicer" custom typeface — a webfont
  download is exactly the kind of thing that stalls on Slow 3G, and the
  brief's whole point is respecting low-bandwidth users over polish-for-its-
  own-sake.
- **Palette:** civic-blue (`#1F3A5F`) + marigold accent (`#E8A93B`) for chrome
  and calls-to-action, chosen to evoke Indian municipal signage/civic colour
  language rather than a generic SaaS palette.
- **Category colour-coding.** Each of the 8 issue categories owns one hue
  (see `src/categoryMeta.js`) — the same pattern real 311/civic-reporting
  tools use so an ops team can scan a list at a glance. That colour follows
  the report through the whole flow: the category badge on the Details
  screen and the ticket header on Confirmation both pick up the colour the
  user chose on screen 1, so the app feels bespoke to their report rather
  than one flat colour throughout. Category icons are a small custom
  line-icon set (`src/components/icons.jsx`) instead of emoji — emoji render
  inconsistently across OS/browser combinations, which is a real risk for a
  bilingual, cross-device audience.
- **Signature element:** the confirmation screen renders the reference ID as
  a torn ticket-stub, tinted in the report's category colour, with a green
  "done" stamp that lands ~200ms after the screen mounts. That's the one
  micro-interaction the brief asked for — meant to feel like the satisfying
  thud of a real paper receipt being stamped, not a bouncy/playful animation.
- **Skyline motif** in the top bar (a low-opacity SVG skyline silhouette) is
  a quiet, recurring brand mark rather than a one-off hero image — it shows
  up on every screen without competing with the ticket-stub as the one
  "signature" moment.
- **Step numbering (1/2/3) at the top** is justified here (unlike decorative
  numbering) because the three screens genuinely are a fixed sequence the
  user needs to track their position in.
- **Bilingual toggle:** every string, including category labels and
  placeholders, is pulled from a single `src/i18n.js` dictionary keyed by
  language — there is no hardcoded English text anywhere in a component.
  Adding a third language means adding one object to that file.
- **Voice input** uses the native `SpeechRecognition` / `webkitSpeechRecognition`
  API (Chrome only, no polyfill) and appends the transcript into the existing
  description field rather than replacing it, so text typing and voice can be
  mixed.
- **Persistence:** submissions are saved to `localStorage` under the key
  `ns_submissions` as an array — no backend, per the brief. Each entry
  includes a `wasOffline` flag captured from `navigator.onLine` at submit
  time.

## What's broken / unfinished

- **Offline queue + auto-sync is not implemented** — this was a stretch goal.
  The app records whether the user was offline at submission time (and shows
  a small notice), but there's no real backend to sync *to*, so "sync" is
  currently just cosmetic. A real implementation would use a Background Sync
  API registration + a queue table in IndexedDB.
- **Photo upload has no compression step.** Large photos are stored as a
  base64 data URL directly in the submission object. On a real device with a
  12MP camera this could bloat localStorage quickly. A production version
  should downscale/compress client-side (e.g. via `<canvas>`) before storing.
- **No automated Lighthouse/WCAG report included** — the stretch goal for a
  screenshot was skipped to keep scope to the required list.
- **Hindi voice recognition (`hi-IN`) quality depends entirely on Chrome's
  built-in model** — it's noticeably less accurate than English on typical
  hardware; there's no fallback UI if a recognized phrase is garbled.

## What I'd build next

1. IndexedDB-backed offline queue with Background Sync, so "queued" in the
   confirmation notice becomes real instead of cosmetic.
2. Client-side photo compression before it ever touches localStorage.
3. A status-tracker view (the other stretch goal) showing Filed → In Review
   → In Progress → Resolved for past submissions, read back from
   localStorage.
4. Replace the emoji category icons with a small custom icon set — emoji
   render inconsistently across OS/browser combinations, which is a real
   risk for a bilingual, cross-device audience.

## AI Use Log

*(Fill in with your actual session — this is a template based on how this
project was scaffolded; adjust the tool names and counts to match what you
genuinely used.)*

| Tool | Approx. usage | What it was used for |
|---|---|---|
| Claude | ~1 long conversation | Scaffolding the full project structure (Vite config, Tailwind tokens, i18n dictionary, all components), writing the Web Speech API hook, and drafting this README |
| _(add any others you used, e.g. Cursor/Copilot for autocomplete, ChatGPT for debugging, etc.)_ | | |

---

Built for the Potens internship assignment.
=======
# potens-intern-frontend-gauri-dabhade
>>>>>>> 7bc33213d3a54d5b6cdb1ba36036e01b01617d5e
