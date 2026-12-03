# Plant Nursery Website (VerdantHaven Nursery)

A responsive, modern web application for a plant nursery built with **React** and **Vite**, featuring botanical glassmorphism styling, room-light plant filtering, interactive care modals, and modular team architecture. Developed as part of the **Techstrota Web Development Internship (Batch 2)**.

---

## Key Features

- **7 Curated Plant Categories:** Browse Indoor, Outdoor, Flowering, Succulents & Cactus, Medicinal, Air-Purifying, and Fruit Plants.
- **Interactive Plant Discovery:** Filter plants by room-light conditions, inspect care requirements in a quick-view modal, and get instant feedback via live toast notifications.
- **Botanical Glassmorphism UI:** Editorial hero section, fluid animations powered by Motion, and responsive layouts optimized for desktop, tablet, and mobile viewports.
- **Complete Multi-Page Experience:** Includes Home, About, Products, Services, Gallery, Editorial Gardening Blog, FAQs, and Contact sections.
- **Accessibility & Discoverability:** Built with semantic HTML5, WCAG 2.2 AA accessibility considerations, and SEO/AEO/GEO-friendly document structure.
- **Conflict-Free Modular Architecture:** Isolated developer module directories (`src/modules/vicky` and `src/modules/laxman`) backed by a centralized dataset (`src/data/nurseryData.js`).

---

## Tech Stack

- **Framework:** React
- **Build Tool:** Vite
- **Routing:** React Router
- **Styling:** Tailwind CSS (`@tailwindcss/vite`)
- **Icons & Motion:** Lucide React, Motion
- **3D & Visual Enhancements:** Three.js (`three`, `@react-three/fiber`, `@react-three/drei`)

---

## Project Structure

```text
Plant-Nursery-Website/
├── public/                     # Static public assets and favicons
├── src/
│   ├── components/
│   │   └── common/             # Shared reusable UI components (modals, cards, toasts)
│   ├── data/
│   │   └── nurseryData.js      # Centralized dataset for plants, categories, FAQs, and blog posts
│   ├── modules/
│   │   ├── vicky/              # Header, Home, CTA, Gallery, FAQs, Contact
│   │   └── laxman/             # About, Products, Services, Why Choose Us, Footer
│   ├── App.jsx                 # Application routes and layout wrapper
│   ├── main.jsx                # React DOM entry point
│   └── index.css               # Global styles and Tailwind CSS imports
├── index.html                  # Root HTML entry point for Vite
├── package.json                # Project dependencies and scripts
└── vite.config.js              # Vite configuration
