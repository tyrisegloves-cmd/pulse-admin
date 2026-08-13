# UI/UX Polish Plan — Pulse Pharma Admin

## Overview
4 workstreams, executed in order of dependency. The critical Tailwind v4 theme fix underpins everything else.

---

## Workstream 1: Fix Tailwind v4 Theme Wiring (Foundation)

**Problem:** Missing `@theme inline` block and `@custom-variant dark` means **331 semantic token classes** (`bg-background`, `text-foreground`, `bg-card`, `bg-muted`, `border-border`, `bg-primary`, `ring-primary`, etc.) generate **zero CSS**. Also, `dark:` variants compile to `@media (prefers-color-scheme: dark)` instead of class-based `.dark` toggling.

### Step 1.1 — Add `@theme inline` block to `globals.css`
Add after the `@import "tailwindcss";` line:
```css
@custom-variant dark (&:is(.dark *));

@theme inline {
  --color-background: hsl(var(--background));
  --color-foreground: hsl(var(--foreground));
  --color-card: hsl(var(--card));
  --color-card-foreground: hsl(var(--card-foreground));
  --color-popover: hsl(var(--popover));
  --color-popover-foreground: hsl(var(--popover-foreground));
  --color-primary: hsl(var(--primary));
  --color-primary-foreground: hsl(var(--primary-foreground));
  --color-secondary: hsl(var(--secondary));
  --color-secondary-foreground: hsl(var(--secondary-foreground));
  --color-muted: hsl(var(--muted));
  --color-muted-foreground: hsl(var(--muted-foreground));
  --color-accent: hsl(var(--accent));
  --color-accent-foreground: hsl(var(--accent-foreground));
  --color-destructive: hsl(var(--destructive));
  --color-destructive-foreground: hsl(var(--destructive-foreground));
  --color-border: hsl(var(--border));
  --color-input: hsl(var(--input));
  --color-ring: hsl(var(--ring));
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
}
```

### Step 1.2 — Update `AdminShell.tsx` hardcoded classes
- Replace `bg-gray-50 dark:bg-background` → `bg-background` (the shell background)
- Replace `border-red-600` on h1 → `border-primary`
- Remove the now-redundant `dark:` prefixes where semantic tokens handle it natively

### Step 1.3 — Update `TopNav.tsx` hardcoded classes
- Replace `bg-white dark:bg-card` → `bg-card`
- Replace `border-gray-200 dark:border-border` → `border-border`
- Remove redundant `dark:` prefixes now covered by tokens

### Step 1.4 — Update `StatCard.tsx` hardcoded classes
- Replace `bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-800` → `bg-card border-border`
- Replace `text-gray-500 dark:text-muted-foreground` → `text-muted-foreground`
- Replace `text-gray-900 dark:text-foreground` → `text-foreground`
- Add `group` class to the card root to fix the broken `group-hover:scale-110` on the icon tile

### Step 1.5 — Clean up `globals.css`
- Remove the dead `:root`/`.dark` custom app tokens block (`--color-sidebar-bg`, `--color-topnav-bg`, `--color-main-bg`, etc.) — these are never referenced via Tailwind utilities
- Remove the unused `.text-grad-crimson` class
- Keep `--brand-grad`, `.bg-brand-grad`, `.logo-pulse-trace`, `.shimmer`, scrollbar styles

### Step 1.6 — Verify build
Run `next build` and visually confirm semantic tokens are now in the CSS output.

---

## Workstream 2: Fix Bugs & Dead Code

### Step 2.1 — Remove dead `MobileNav.tsx`
- Delete `src/components/layout/MobileNav.tsx` (never imported; drawer lives in `Sidebar.tsx`)

### Step 2.2 — Remove no-op theme toggle button from `TopNav.tsx`
- Since `forceDark: true` locks to dark, remove the Sun/Moon toggle button and its imports (`Sun`, `Moon`)
- Remove `theme` and `onToggleTheme` from `TopNavProps`
- Remove the theme-related props passed from `AdminShell`

### Step 2.3 — Fix mobile drawer exit animation in `AdminShell.tsx`
Current pattern: `onMobileClose` prop flips to `undefined` instantly, killing `AnimatePresence` children before they can exit-animate. Fix:
- Add a separate `mobileDrawerVisible` state that remains `true` until the exit animation completes
- Use `onAnimationComplete` / `onExit` callback from framer-motion to then set `mobileMenuOpen = false`
- Or simpler: keep `onMobileClose` always defined while the drawer is animating out — use a `isClosing` ref

### Step 2.4 — Fix duplicate "Security" link in `UserMenu.tsx`
- Remove the "Security" menu item (same href `/profile` as "My Profile") or change it to a dedicated security section

### Step 2.5 — Fix page title fallback in `AdminShell.tsx`
- Add `/search` and `/notifications` to the title resolution logic so they show correct headings instead of "Dashboard"

### Step 2.6 — Fix `--shadow-glow` undefined variable
- `src/app/(admin)/notifications/page.tsx:111` uses `shadow-[var(--shadow-glow)]` — define the variable or replace with a standard shadow class

---

## Workstream 3: Layout & Spacing Consistency

### Step 3.1 — Align TopNav and main content horizontal padding
- TopNav: `px-4 lg:px-6` → `px-6 lg:px-8` (match the main content area)
- Footer: `px-6` → `px-6 lg:px-8` (match main content)

### Step 3.2 — Center collapsed sidebar nav icons
- In `Sidebar.tsx`, when `collapsed`, add `justify-center` to nav link items (currently icons sit left-aligned with `px-3` in the 72px rail)
- Adjust brand header and sign-out (already have `justify-center` when collapsed — make nav links consistent)

### Step 3.3 — Enlarge sidebar collapse toggle button
- Current: `w-6 h-6` (24px) — below the 44px touch target recommendation
- Increase to `w-8 h-8` with the chevron icon still 12px, and adjust positioning

### Step 3.4 — Add `aria-label` to Breadcrumbs nav
- Change `<nav className="...">` → `<nav aria-label="Breadcrumb" className="...">`

### Step 3.5 — Add `aria-current="page"` to active sidebar link
- In `Sidebar.tsx`, add `aria-current={active ? "page" : undefined}` to the nav `<Link>`

### Step 3.6 — Add Escape-to-close to `UserMenu` and notification dropdown
- Add a `keydown` listener for Escape in both `UserMenu.tsx` and the notification section of `TopNav.tsx`

---

## Workstream 4: Loading/Error States, Page Transitions & Animations

### Step 4.1 — Add `loading.tsx` skeleton for admin routes
Create `src/app/(admin)/loading.tsx`:
- Skeleton layout matching the AdminShell structure (sidebar placeholder + content area)
- Content area: skeleton h1 + skeleton cards in a grid
- Uses the existing `Skeleton` component from `src/components/ui/shadcn/skeleton.tsx`
- Applies a subtle pulse animation

### Step 4.2 — Add `template.tsx` for page transition animation
Create `src/app/template.tsx` (wraps every page including auth):
- framer-motion `motion.div` with `initial={{ opacity: 0, y: 8 }}` → `animate={{ opacity: 1, y: 0 }}`
- Duration ~0.3s ease-out for a smooth, subtle fade-up between route changes

### Step 4.3 — Add `error.tsx` for admin routes
Create `src/app/(admin)/error.tsx`:
- "Something went wrong" card with a retry button
- Clean error boundary that doesn't break the shell layout

### Step 4.4 — Fix root page spinner visibility
- `src/app/page.tsx` spinner uses `border-primary/20 border-t-primary` which are now fixed after Workstream 1
- Verify the spinner is visible after the theme fix (it should be, but confirm)

### Step 4.5 — Add entrance animation to `PagePlaceholder` component
- Wrap the placeholder card in a framer-motion `motion.div` with a fade-up entrance
- Matches the animation style already used on dashboard/medicines pages

---

## Files Modified (Summary)

| File | Action |
|------|--------|
| `src/app/globals.css` | Add `@theme inline` + `@custom-variant dark`, remove dead tokens |
| `src/components/layout/AdminShell.tsx` | Fix hardcoded classes, fix drawer exit animation, fix title fallback, remove theme props |
| `src/components/layout/TopNav.tsx` | Fix hardcoded classes, remove theme toggle button |
| `src/components/layout/Sidebar.tsx` | Center collapsed icons, enlarge toggle, add aria-current |
| `src/components/layout/Footer.tsx` | Align padding |
| `src/components/layout/Breadcrumbs.tsx` | Add aria-label |
| `src/components/layout/UserMenu.tsx` | Add Escape close, fix duplicate Security link |
| `src/components/layout/MobileNav.tsx` | **Delete** |
| `src/components/ui/StatCard.tsx` | Fix hardcoded classes, add `group` class |
| `src/app/(admin)/loading.tsx` | **Create** — skeleton loading UI |
| `src/app/template.tsx` | **Create** — page transition animation |
| `src/app/(admin)/error.tsx` | **Create** — error boundary page |
| `src/components/ui/PagePlaceholder.tsx` | Add entrance animation |

## Execution Order
1. Workstream 1 (theme) → verify build passes
2. Workstream 2 (bugs) → verify build passes
3. Workstream 3 (layout) → verify build passes
4. Workstream 4 (animations) → final build + lint check