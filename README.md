# 🩺 Pulse Pharma Admin Console

The admin dashboard for **Pulse Pharma** — a modern pharmacy management system. Built with Next.js, Supabase, and Tailwind CSS.

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** ≥ 18
- **npm** (or yarn/pnpm)
- A **Supabase** project (shared with the public Pulse Pharma website)

### Installation

```bash
# Clone the repository
git clone https://github.com/tyrisegloves-cmd/pulse-admin.git
cd pulse-admin

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Supabase credentials

# Start the development server
npm run dev
```

The app will be running at [http://localhost:3000](http://localhost:3000).

### Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase publishable (anon) key |
| `NEXT_PUBLIC_PUBLIC_SITE_URL` | URL of the public-facing customer site |

> 👉 All Supabase values are found in your project's **Settings → API**.

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | **Next.js 16** (App Router) |
| UI | **React 19**, **Tailwind CSS 4**, **shadcn/ui** |
| Icons | **Lucide React** |
| Animations | **Framer Motion** |
| Auth & Database | **Supabase** (SSR auth, Row-Level Security) |
| Language | **TypeScript 5** |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── (admin)/              # Protected admin route group
│   │   ├── layout.tsx        # Admin shell (sidebar + top nav)
│   │   ├── dashboard/        # ✅ Dashboard (mock data)
│   │   ├── customers/        # 🔲 Customer Management (placeholder)
│   │   ├── medicines/        # 🔲 Medicines Management (placeholder)
│   │   ├── orders/           # 🔲 Orders Management (placeholder)
│   │   ├── prescriptions/    # 🔲 Prescription Verification (placeholder)
│   │   └── settings/         # 🔲 Settings (placeholder)
│   ├── (auth)/               # Auth route group
│   │   ├── login/            # ✅ Login page
│   │   └── unauthorized/     # ✅ Unauthorized access page
│   ├── layout.tsx            # Root layout with AuthProvider
│   ├── page.tsx              # Root redirect to /dashboard
│   └── globals.css
├── components/
│   ├── auth/                 # AuthProvider, AdminGuard
│   ├── layout/               # Sidebar, TopNav, Footer, MobileNav, etc.
│   ├── ui/                   # StatCard, StatusBadge, PagePlaceholder, etc.
│   └── ui/shadcn/            # shadcn/ui primitives
├── hooks/                    # useAuth, useTheme
├── lib/
│   ├── data/                 # Dashboard mock data
│   ├── supabase/             # Client, server, and middleware helpers
│   └── utils/                # Utility functions
├── services/                 # Auth service (server-side)
├── types/                    # TypeScript type definitions
└── middleware.ts              # Route protection middleware
```

---

## ✅ Current Status

### Implemented
- ✅ Authentication (login, session management, admin role enforcement)
- ✅ Protected routes with middleware
- ✅ Dashboard with stats, recent orders, low stock alerts
- ✅ Responsive sidebar & mobile navigation
- ✅ Dark/light theme toggle
- ✅ Admin guard (client & server-side)

### In Progress / Planned
- 🔲 **Medicines Management** — CRUD, stock tracking, categories
- 🔲 **Orders Management** — Status tracking, delivery, prescription verification
- 🔲 **Customer Management** — Search, profiles, order history, communication
- 🔲 **Prescription Verification** — Approve/reject workflow, image viewing
- 🔲 **Categories & Inventory** — Catalogue organization, stock levels
- 🔲 **Reports & Analytics** — Sales reports, revenue charts
- 🔲 **Settings & Profile** — Account, pharmacy profile, notifications
- 🔲 **Supabase Integration** — Replace mock data with real API calls

---

## 🧩 Key Features

### Authentication
- Supabase-based auth with email/password
- Server-side role verification (`checkAdminAccess`)
- Middleware route protection
- Unauthorized redirect to public site

### Dashboard
- Key metrics overview (orders, revenue, customers, medicines)
- Recent orders with status badges
- Low stock alerts
- Quick action cards
- Revenue overview chart

### Navigation
- Collapsible sidebar with icon-based items
- Mobile-responsive hamburger menu
- Breadcrumb navigation
- Permission-based item visibility

---

## 📜 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Production build
npm run start        # Start production server
npm run lint         # Run ESLint
npm run typecheck    # TypeScript type checking
```

---

## 📋 License

This project is **private** and proprietary to Pulse Pharma.

---

<p align="center">
  Built with ❤️ by <strong>Tyrese Glover</strong>
</p>
