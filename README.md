# Shattabha

**Shattabha** (شطبها) is An interior design and decor booking demonstration platform built with **React + Vite + TypeScript** and **Arabic (RTL) support**. It connects users with professional designers and contractors for home renovation and interior design projects in Egypt.

## About

Shattabha is a demo application showcasing a platform where users can:

- Browse and filter professional interior designers by city, style, and budget
- View designer profiles with portfolios, ratings, and service offerings
- Explore different design styles (Modern, Classic, Neo-Classic, Boho, Minimal, Nordic)
- Estimate project costs based on area and designer pricing
- Access three main demo phases: browse/filter, detail/booking/estimator, and My Bookings/cancel

The platform features 8 professional designers based in various Egyptian cities including Cairo, Giza, Alexandria, New Cairo, Sheikh Zayed, Maadi, and Heliopolis.

## Designers

The platform includes 8 vetted designers:

1. **استوديو بيتك** (Studio Betek) - Cairo - Modern, Minimal, Scandinavian - 4.8★ (128 reviews, 8 years)
2. **لمسة للتصميم الداخلي** (Lamsa) - Giza - Modern, Classic, Neo-Classic - 4.7★ (95 reviews, 10 years)
3. **دار الديكور** (Dar al-Dekor) - Alexandria - Classic, Neo-Classic, Minimal - 4.6★ (110 reviews, 14 years)
4. **أركان للتشطيب والديكور** (Arkan) - Cairo - Boho, Minimal, Scandinavian - 4.5★ (84 reviews, 7 years)
5. **سكن ستوديو** (Sakan Studio) - New Cairo - Scandinavian, Minimal - 4.9★ (76 reviews, 6 years)
6. **فن البيت** (Fan al-Bayt) - Sheikh Zayed - Neo-Classic, Boho, Minimal - 4.7★ (62 reviews, 5 years)
7. **مساحات للتصميم** (Masaha) - Maadi - Boho, Minimal - 4.6★ (91 reviews, 9 years)
8. **بيتنا للديكور** (Bayna) - Heliopolis - Classic, Minimal - 4.4★ (115 reviews, 11 years)

## Phase Overview

Shattabha features three demo phases:

| Phase | Description |
|-------|-------------|
| **Browse / Filter** | Search and filter designers by city, design style, and maximum budget. Includes keyword search. |
| **Detail / Booking / Estimator** | View detailed designer profiles, review services and portfolios, get cost estimates per square meter, and initiate contact. |
| **My Bookings / Cancel** | Manage booking status and track projects (demo functionality). |

## Getting Started

### Prerequisites

- Node.js (>= 18.x)
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Starts the Vite development server with hot module replacement. The app runs with Arabic RTL layout by default.

### Build

```bash
npm run build
```

Builds the production version. The build is configured with `base: '/shattabha/'` for GitHub Pages deployment.

### Live Demo

🌐 **https://ahmeddsamii21.github.io/shattabha/**

## Tech Stack

- **React 19** with React Compiler ready
- **Vite 8** for fast dev server and builds
- **TypeScript** for type safety
- **Axios** for API requests
- **React Router** for client-side routing (hash-based)
- **Cairo** Arabic font for RTL support
- **Oxlint** for linting

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run lint` | Run Oxlint code linting |
| `npm run preview` | Preview production build locally |

## Deployment

The project is configured for GitHub Pages at `https://<username>.github.io/shattabha/`. The `base` field in `vite.config.ts` is set to `/shattabha/`. Run `npm run build` followed by `npm run preview` to test the built output locally.

---

**Shattabha** — bringing together homeowners and interior design professionals across Egypt.