## Dashboard Professional Red/White Redesign

**Goal:** Clean, pharmaceutical-grade light-first design — white/off-white backgrounds, red (#dc2626) accent, no visual noise. Professional, airy, trustworthy.

---

### 1. `src/app/globals.css` — Light-first theme overhaul

**Light mode (new default):**
- Background: `#f9fafb` (warm off-white, not pure white)
- Card: `#ffffff` with subtle `border-gray-200`
- Primary: `0 84% 60%` → `220 40% 50%` (deeper, richer `#dc2626` red)
- Muted text: `gray-500` range
- Borders: `gray-200` range
- Remove all the glow tokens (`--shadow-glow`, `--aurora-*`), glass utilities, `card-sheen`, `card-grad-border`, `bg-aurora` — these add visual noise
- Keep `--brand-grad` but simplify to a clean red gradient
- Remove dark mode aurora glow values (or make them much subtler)

**Dark mode:**
- Keep as-is but tone down the aurora/glow intensity significantly so it doesn't feel like a gaming UI

**Utilities to remove:**
- `.glass` — frosted glass is over-designed for a clean dashboard
- `.card-grad-border` — hover gradient ring is flashy
- `.card-sheen` — top sheen line is noise
- `.bg-aurora` — fixed radial glow is distracting
- `.bg-brand-grad` — keep but only for intentional accent elements

**Utilities to add:**
- `.card-hover-lift` — simple `hover:shadow-md hover:-translate-y-0.5 transition-all` for clean elevation on hover
- Clean elevation shadows (no red tint in shadows)

### 2. `src/components/ui/StatCard.tsx` — Red header stripe + white body

Redesign to:
- White card with `rounded-xl` (not `rounded-2xl`)
- **Thin red gradient stripe** at the top (4px, `bg-brand-grad`, `rounded-t-xl`)
- Icon in a small clean circle: white bg, red icon (or light red bg `bg-red-50`, red-600 icon)
- Label in `text-gray-500 text-xs font-medium uppercase tracking-wide`
- Value in `text-gray-900 text-2xl font-bold`
- Change indicator below with clean green/red text
- Hover: subtle `shadow-md` lift
- Remove all glow, gradient background, dark complex icon backgrounds

### 3. `src/components/ui/QuickActionButton.tsx` — Clean white cards

- White bg, `rounded-xl`, subtle `border-gray-200`
- Icon in a small colored circle (light pastel bg matching the action color)
- Text: `text-gray-900 font-semibold`, description `text-gray-500`
- Hover: subtle lift + border color change to `gray-300`
- Remove `card-grad-border`, glow shadows

### 4. `src/app/(admin)/dashboard/page.tsx` — Clean professional layout

**Page structure:**
- Greeting header: "Good morning, Admin" with date, instead of just the auto-generated title
- Cleaner section spacing: `space-y-8`

**Stat cards grid:**
- `grid-cols-2 lg:grid-cols-3` (not 6 across — too cramped)
- Each card breathes with `p-6`

**Quick Actions:**
- Horizontal scrollable row on mobile, grid on desktop
- Fewer columns: `grid-cols-3 lg:grid-cols-6`

**Recent Orders table:**
- White card, clean borders
- Table header: light gray bg `bg-gray-50` with `text-gray-500 text-xs uppercase`
- Rows: clean spacing `py-4`, hover `bg-gray-50`
- Status badges: clean and readable

**Low Stock section:**
- White card, clean list items
- Progress bars: simple red/orange/yellow with `rounded-full`
- Remove heavy borders, use subtle separators

**Revenue chart:**
- Clean white card
- Bar chart: soft red bars (`bg-red-500` with `hover:bg-red-600`), no gradient
- Rounded top bars, clean axis labels
- Add subtle `bg-gray-50` background behind bars

**Recent Customers:**
- Clean table matching orders style
- Avatar circles with red gradient (keep existing)

### 5. `src/lib/data/dashboard-mock.ts` — Update icon styles

Change all stat card `iconBg` from dark translucent (`bg-blue-950/50 border border-blue-800/30`) to clean light pastels:
- `bg-red-50 text-red-600`
- `bg-blue-50 text-blue-600`
- `bg-green-50 text-green-600`
- `bg-amber-50 text-amber-600`
- `bg-purple-50 text-purple-600`
- `bg-cyan-50 text-cyan-600`

### 6. `src/components/layout/AdminShell.tsx` — Clean wrapper

- Remove `bg-aurora` from the root container
- Set a clean `bg-gray-50` background for the main area
- Page title area: cleaner typography, add a red left accent bar to the title
- Remove decorative elements

### 7. `src/components/layout/Sidebar.tsx` — Clean professional sidebar

- Remove `glass` class — use solid white bg (`bg-white`) with clean `border-r border-gray-200`
- Active item: clean red bg (`bg-red-600 text-white rounded-lg`) — no glow, no gradient pill
- Remove the brand glow div behind the logo header
- Remove active left accent bar (the glowing dot)
- Hover: `bg-gray-100` (clean gray)
- Clean divider lines

### 8. `src/components/layout/TopNav.tsx` — Clean top bar

- Solid white bg with `border-b border-gray-200`
- Remove backdrop-blur, gradient hairline bottom border
- Search input: clean `bg-gray-100 rounded-lg` border
- Notification dropdown: clean white, subtle shadow
- Remove glow effects on notification dots

### 9. `src/components/ui/shadcn/button.tsx` — Clean buttons

- Default: solid `bg-red-600 hover:bg-red-700 text-white` with clean `shadow-sm hover:shadow-md`
- Remove gradient, remove glow shadows, remove `hover:-translate-y`
- Keep `glow` variant but make it a simple `ring-2 ring-red-200` focus style instead

### 10. `src/components/ui/shadcn/card.tsx` — Clean card base

- Remove `shadow-[var(--shadow-card)]` default shadow (or use minimal `shadow-sm`)
- Clean `border-gray-200`

### 11. `src/components/ui/StatusBadge.tsx` — Keep as-is

These already use clean semantic colors that work well in light mode.

### 12. `src/components/LogoPulse.tsx` — Simplify

- Keep the brand-grad background but remove the pulse animation (or make it very subtle)
- Clean shadow instead of red glow

---

### Files Modified (14 total):
1. `src/app/globals.css`
2. `src/app/(admin)/dashboard/page.tsx`
3. `src/components/ui/StatCard.tsx`
4. `src/components/ui/QuickActionButton.tsx`
5. `src/lib/data/dashboard-mock.ts`
6. `src/components/layout/AdminShell.tsx`
7. `src/components/layout/Sidebar.tsx`
8. `src/components/layout/TopNav.tsx`
9. `src/components/ui/shadcn/button.tsx`
10. `src/components/ui/shadcn/card.tsx`
11. `src/components/LogoPulse.tsx`
12. `src/components/ui/PagePlaceholder.tsx` (update to match clean style)
13. `src/components/layout/UserMenu.tsx` (clean dropdown)

### Verification:
- `npx tsc --noEmit` passes
- Both light and dark modes work
- All sidebar links, dashboard links, search, notifications resolve correctly