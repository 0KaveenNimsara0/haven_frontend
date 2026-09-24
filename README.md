<div align="center">

# HAVEN — Boutique Villa Discovery Sri Lanka

<p align="center">
  <strong><em>“Somewhere worth slowing down.”</em></strong>
</p>

![HAVEN Title Banner](public/images/haven-banner.jpg)

<p align="center">
  <a href="https://0kaveennimsara0.github.io/haven_frontend/"><strong>Explore Live Concept Showcase &rarr;</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.3-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License" />
</p>

</div>

---

## 🌿 Editorial Concept & Visual Direction

**HAVEN** is an open-source, frontend-only boutique villa discovery website concept celebrating Sri Lanka's **Tropical Modernism** architectural heritage.

Rather than resembling a generic booking engine or OTA marketplace with aggressive badges and countdowns, HAVEN embodies the spirit of quiet tropical architecture:
* **Warm Ivory Canvas:** `#F8F5EE`
* **Deep Olive Framing:** `#354237`
* **Charcoal Reading Text:** `#252923`
* **Sand Partitions:** `#E8DECE`
* **Restrained Terracotta:** `#B9684C`
* **Editorial Typography:** Google Fonts *Newsreader* (Display Serif) paired with *Plus Jakarta Sans* (Clean architectural Sans).
* **Asymmetrical Compositions:** Generous margins, fine 1px structural rules, small uppercase location tags, and tactile photography.

---

## ✨ Features & Architecture

### 1. Split Editorial Homepage
* **Asymmetric Hero:** Split typography (`"Find your quiet corner."`) with offset landscape and portrait photography.
* **Filter Discovery Bar:** Direct region and party size selector feeding into the catalog search parameters.
* **Curator Selections:** 1 primary architectural feature + 2 stacked previews.
* **Terrain Navigation:** Quick access to *The Coast*, *The Hills*, and *Countryside*.
* **Ethos & Spotlight:** Dedicated study of *Amuna Estate* and tropical climate responsive design.
* **Transparent Guidance:** 3-step explanation of how inquiries and preferences work.
* **Atmospheric Details & FAQ:** Highlighting raw teak, unbaked earth, granite stone, and common guest queries.

### 2. Comprehensive Stays Directory (`/stays`)
* **Multi-Parameter Filtering:** Region (Southern Coast, Central Highlands, Cultural Triangle, Western Coastline), Terrains, and Guest Capacities.
* **Amenity Filter Pills:** Filter by Lap Pool, Private Chef, Fireplaces, Tea Tasting Rooms, and more.
* **Live Sorting:** Sort by Curator Priority, Sample Rate (Ascending/Descending), or Guest Capacity.
* **Synchronized State:** Automatically syncs with URL search parameters (`?region=...&guests=...`).
* **Empty State:** Responsive recovery with a single-click filter reset.

### 3. Villa Details & Inquiry Suite (`/stays/[slug]`)
* **Static Route Generation:** Pre-rendered at build time with `generateStaticParams()`.
* **Photographic Gallery & Lightbox:** Interactive gallery with an accessible fullscreen lightbox supporting keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`).
* **Ethical Inquiry Panel:**
  * Validates check-in/out order and party capacity limits.
  * Explicit disclaimer: *“Dates are inquiry preferences. Availability has not been checked.”*
  * Formatted WhatsApp concierge link (`https://wa.me/...`) with pre-filled message encoding.
  * One-click **Copy Inquiry Details** clipboard button.
  * Zero personal data stored in `localStorage` or external trackers.

### 4. Curated Collections (`/collections`)
* Thematic groupings: *Coastal Hideaways*, *Hill-Country Escapes*, *Space for a Group*, and *Architectural Sanctuaries*.
* Complete with curator perspectives, architectural background, and matching properties.

### 5. Local Shortlist (`/saved`)
* Client-side bookmarking powered by React's `useSyncExternalStore` for persistent, hydration-safe local storage.
* Counter badge in navigation header and one-click "Clear Shortlist" reset.

### 6. Curatorial Philosophy (`/about`)
* In-depth exploration of tropical modernism, passive airflow, Geoffrey Bawa's legacy, and complete image/license attributions.

### 7. Concierge Dialogue (`/contact`)
* Centralized typed configuration (`src/config/site.ts`).
* Handles WhatsApp, email, telephone, and direct notes with graceful degradation if links are unconfigured.

---

## 🚀 Live Deployment on GitHub Pages

The repository includes a ready-to-run GitHub Actions workflow (`.github/workflows/deploy.yml`) configured for automatic static deployment.

### Deploying to GitHub Pages

You have two convenient options to publish to GitHub Pages:

#### Option A: Direct One-Command Deploy (via `gh-pages` package)
Run:
```bash
npm run deploy
```
This automatically compiles your static site into `out/`, creates `.nojekyll`, and pushes the bundle directly to the `gh-pages` branch on your GitHub repository.

Then in your repository:
1. Go to **Settings** &rarr; **Pages**.
2. Under **Build and deployment** &gt; **Source**, select **Deploy from a branch**.
3. Under **Branch**, select `gh-pages` and `/ (root)`. Click **Save**.
4. Your site will be live immediately at:
   **[https://0kaveennimsara0.github.io/haven_frontend/](https://0kaveennimsara0.github.io/haven_frontend/)**

#### Option B: Automatic GitHub Actions (on push to `main`)
1. Push your changes to `main`:
   ```bash
   git add .
   git commit -m "feat: updates"
   git push -u origin main
   ```
2. In GitHub **Settings** &rarr; **Pages**, select **GitHub Actions** under Source.
3. The included `.github/workflows/deploy.yml` workflow will automatically build and publish the site.

---

## 🛠️ Local Development

```bash
# 1. Clone the repository
git clone https://github.com/0KaveenNimsara0/haven_frontend.git
cd haven_frontend

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev

# 4. Run ESLint checks
npm run lint

# 5. Build static export
npm run build
```

---

## 📁 Project Structure

```
├── .github/workflows/
│   └── deploy.yml            # Automated GitHub Actions workflow for GitHub Pages
├── public/
│   └── images/
│       └── haven-banner.jpg  # Project title banner & OpenGraph asset
├── src/
│   ├── app/
│   │   ├── about/            # Curatorial thesis & tropical modernism story
│   │   ├── collections/      # Curated series groupings
│   │   ├── contact/          # Concierge dialogue & direct channels
│   │   ├── saved/            # Local browser shortlist
│   │   ├── stays/            # Search catalog & [slug] property details
│   │   ├── globals.css       # Color tokens, fonts & animations
│   │   ├── layout.tsx        # Metadata, fonts, and global layout wrappers
│   │   ├── not-found.tsx     # Custom 404 detour page
│   │   └── page.tsx          # 9-section editorial homepage
│   ├── components/
│   │   ├── DemoBanner.tsx    # Concept project disclaimer bar
│   │   ├── DiscoveryBar.tsx  # Region & guest search bar
│   │   ├── Footer.tsx        # Editorial footer
│   │   ├── GalleryViewer.tsx # Accessible full-screen lightbox
│   │   ├── Header.tsx        # Navigation header with saved badge
│   │   ├── InquiryPanel.tsx  # Date preference & WhatsApp draft generator
│   │   └── VillaCard.tsx     # Editorial property card
│   ├── config/
│   │   └── site.ts           # Central typed contact & meta configuration
│   ├── context/
│   │   └── SavedPropertiesContext.tsx # Memoized useSyncExternalStore provider
│   ├── data/
│   │   └── villas.ts         # 6 fictional demonstration listings & collections
│   └── types/
│       └── villa.ts          # TypeScript interfaces & domain models
├── next.config.ts            # Static export & GitHub Pages basePath configuration
└── README.md
```

---

## 📜 Ethical Disclaimers & Licensing

* **Demonstration Concept:** HAVEN is a frontend design concept. All villas (*Villa Kalapuwa, Amuna Estate, Kurundu House, etc.*) are fictional demonstration entities. No real bookings or financial transactions take place.
* **Imagery:** Sourced from architectural and landscape photography under open royalty-free licenses (Unsplash).
* **Source Code License:** Distributed under the [MIT License](LICENSE).