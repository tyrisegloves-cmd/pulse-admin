## Two-part plan: (A) wire up every button/link, (B) Crimson Premium Dark refresh

All existing patterns are reused (shadcn CSS-variable theming, `PagePlaceholder`, `ADMIN_NAV_ITEMS`, framer-motion, lucide). No new dependencies. Both light and dark modes fixed.

---

### PART A — No more dead clicks / 404s

**Create missing pages as polished scaffolds** (reusing an upgraded `PagePlaceholder`, themed per-page icon + accent):
- `src/app/(admin)/categories/page.tsx`
- `src/app/(admin)/inventory/page.tsx`
- `src/app/(admin)/reports/page.tsx`
- `src/app/(admin)/administrators/page.tsx`
- `src/app/(admin)/profile/page.tsx`
- `src/app/(admin)/notifications/page.tsx` (for "View all notifications")
- `src/app/(admin)/search/page.tsx` (reads `?q=`, echoes the query, "search index coming soon" scaffold)
- `src/app/(admin)/orders/[id]/page.tsx` + `src/app/(admin)/customers/[id]/page.tsx` (detail scaffolds showing the id — makes dashboard rows clickable to a real page)

**Repoint / wire the dead elements:**
- `src/lib/data/dashboard-mock.ts` — fix `/analytics` → `/reports` (broken quick action).
- `src/components/layout/TopNav.tsx` —
  - Convert `NOTIFICATIONS` to `useState` so **"Mark all read"** clears the unread count locally.
  - **"View all notifications"** → `<Link href="/notifications">`.
  - Each notification row → `<Link>` by type (order→`/orders`, prescription→`/prescriptions`, stock→`/medicines`, system→`/reports`).
  - Wrap both search inputs (desktop + mobile) in a `<form>` that `router.push("/search?q=…")` on submit.
- `src/components/layout/UserMenu.tsx` — **"Security"** → `<Link href="/profile">` (distinct from Account Settings→`/settings`).
- `src/app/(auth)/login/page.tsx` — **"Remember me"**: when checked, persist the email to `localStorage` on submit and prefill it on mount; otherwise clear it.
- `src/app/(admin)/dashboard/page.tsx` — wrap order rows in `<Link href={"/orders/"+id}>` and customer rows in `<Link href={"/customers/"+id}>`.

**Middleware:** add `/search` and `/notifications` to `PROTECTED_PREFIXES` in `src/middleware.ts` so they're gated (the `[id]` routes are already covered by the `/orders`, `/customers` prefixes).

**Upgrade `PagePlaceholder`** to the new theme (rich icon tile with brand glow, gradient badge) so every "coming soon" page looks intentional and on-brand.

---

### PART B — Crimson Premium Dark aesthetic

**`src/app/globals.css` (single source of truth):**
- Deep charcoal surfaces: background `#0a0a0d`, card `#131318`/`#16161c` with elevation hierarchy.
- Crimson brand scale + `--primary-gradient` (`#ef4444`→`#dc2626`→`#b91c1c`), `--brand-glow` rgba tokens.
- Elevation tokens: `--shadow-card`, `--shadow-card-hover`, `--shadow-glow`.
- Utilities: `.glass` (translucent + backdrop-blur), `.card-grad-border` (gradient ring), `.bg-aurora` (subtle fixed radial red glow for the main canvas).
- Fix light-mode semantic tints so StatusBadge/accents aren't muddy in light mode.
- New `aurora-float` keyframe for the background glow.

**Component upgrades (gradient + glow + elevation, all token-driven):**
- `components/ui/shadcn/button.tsx` — default variant → crimson gradient + glow shadow; add a `glow` variant.
- `components/ui/shadcn/card.tsx` — richer default elevation; hover lift.
- `components/ui/StatusBadge.tsx` — brighter tokenized semantic colors (both themes).
- `components/ui/StatCard.tsx` — gradient icon tile with glow, top sheen, hover gradient-border lift.
- `components/ui/QuickActionButton.tsx` — gradient icon tile, hover lift.
- `components/layout/Sidebar.tsx` — glassy panel, brand-glow header, active item = gradient pill + glow + left accent bar, refined hover.
- `components/layout/TopNav.tsx` — gradient hairline bottom border, search focus-glow, polished dropdowns.
- `components/layout/AdminShell.tsx` — fixed radial crimson glow behind `<main>`, refined page-title eyebrow.
- `app/(admin)/dashboard/page.tsx` — richer table headers/dividers, gradient chart bars, section title accents.
- Reconcile hardcoded red (`LogoPulse.tsx`, login/unauthorized gradients) onto the brand tokens so the red is consistent everywhere.

---

### Verification
- `npx tsc --noEmit` passes.
- `npm run dev`, then click every sidebar item, every dashboard quick-action / "View All" / "Full Analytics", the search bar, the bell ("Mark all read", "View all", each row), and the user menu (Profile, Settings, Security, Sign Out), plus dashboard order/customer rows — all resolve to a real themed page, no 404s, no dead buttons.
- Toggle light/dark — both look correct.

**Note:** pages remain scaffolds (no real CRUD/Supabase queries) per your "Polished scaffolds + wire dead buttons" choice. Functionality can be layered in later.