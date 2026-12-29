# RareMints — NFT Marketplace UI

**RareMints** is a dark-themed, responsive NFT Marketplace frontend built with HTML, CSS, and vanilla JavaScript. It showcases digital artworks, curated collections, live-style auction bidding cards, creator highlights, and a standalone login interface.

---

## Table of Contents

- [Overview](#overview)
- [Features & Sections](#features--sections)
- [Pages Included](#pages-included)
- [Design System](#design-system)
- [Tech Stack & Libraries](#tech-stack--libraries)
- [Project Structure](#project-structure)
- [Asset Inventory](#asset-inventory)
- [Getting Started](#getting-started)
- [Current Status & Known Notes](#current-status--known-notes)
- [Portfolio Project Details (Ready to Paste)](#portfolio-project-details-ready-to-paste)
- [Author](#author)

---

## Overview

RareMints is a frontend showcase template designed for discovering, exploring, and bidding on digital collectibles such as NFTs, artwork, and music. It pairs a deep-space dark palette (`#070A29`) with vibrant violet gradients, animated floating cards, hover transitions, and responsive CSS Grid layouts.

- **Repository:** [BhalodiaDivya/Raremints](https://github.com/BhalodiaDivya/Raremints)
- **Type:** Static Frontend Web Application (UI/UX Template)
- **Author:** Divya Bhalodia (`@Divya2208`)

---

## Features & Sections

### 1. Navigation Bar (`index.html`)
- Gradient brand wordmark (**Rare Mints**) styled with `Kaushan Script`.
- Primary navigation links: **Home**, **Collections**, **Explore**, **Questions**, and **About**.
- Glowing search bar with an animated indigo/purple focus border (`@keyframes glow`).
- **Wallet** CTA button featuring a Remix Icon dollar icon.
- Responsive mobile hamburger toggle (`ri-menu-2-line`) and slide-in blurred menu drawer at `<= 900px`.

### 2. Hero Section (`index.html`)
- Headline: *"NFT MARKETPLACE — Collect Next Generation [NFTs / Arts / Music] Today"*.
- Dynamic typing effect powered by **Typed.js** cycling through `'NFTs'`, `'Arts'`, and `'Music'`.
- **Join** CTA button.
- Featured hero artwork (`Images/Men.jpg`) backed by layered, rotated translucent shapes.
- Two floating animated pill badges using CSS keyframes (`bid` and `name`):
  - **Current Bid:** `7.22 ETH`
  - **Creator Badge:** `Divya Bhalodia` (`@Divya2208`)

### 3. Collections — Latest Artworks (`index.html`)
- 4-column staggered grid (even cards offset upward with `translateY(-30px)`).
- Displays **8 artwork cards** (`art_01.jpg` – `art_08.jpg`) including `#Metaverse` (*The Salvare*) and `#PolyDoll` (*The Native*).
- Smooth zoom-in image hover effect and highlight color transitions.

### 4. Top Collections Slider (`index.html`)
- Horizontal card slider structure (`[data-slider]`) showcasing **6 collections** (`showcase-1.jpg` – `showcase-5.jpg`, `showcase-6.gif`).
- Each card includes a cover preview, overlapping creator avatar (`avatar-1.jpg` – `avatar-6.gif`), verified checkmark badge (Ionicons), collection title, creator handle, and item count (`25 Items`).
- Previous/next arrow controls and responsive `--slider-item` breakpoints (`1` → `2` → `3` → `4` visible cards).

### 5. Discover Items — Bidding Grid (`index.html`)
- Responsive grid scaling from 1 to 4 columns across breakpoints.
- Displays **8 NFT item cards** mixing static images and animated GIFs (`showcase-8.gif`, `showcase-7.jpg`, `showcase-6.gif`, `anime-2.jpg`, `doodle-2.jpg`, `porsche-3.jpg`, `robot-3.jpg`, `monkey-3.jpg`).
- Hover-reveal **Bid** button with flash icon (`ion-icon`).
- Gradient auction countdown pill badges on featured items (e.g., `5d 4h 18m 37s`, `7d 22h 8m 22s`).
- Metadata footer showing **Price** and **Highest Bid** in **ETH** alongside the Ethereum SVG icon.

### 6. Speciality Section (`index.html`)
- 4-column value proposition grid:
  1. **01 — Huge Collection**
  2. **02 — Highest Quality**
  3. **03 — Top Resources**
  4. **04 — Easy Transactions**
- Custom SVG icons inside gradient cards that perform a 360° Y-axis rotation on hover.
- Large background index numbers (`01`–`04`) that fade from `opacity: 0.2` to `1` on hover.

### 7. Authentication UI (`Login.html`)
- Standalone dark-themed login card with glowing purple shadow and border accents.
- Email and password fields with focused border highlights.
- *Forgot Password?* link and blue-to-purple gradient **Log In** button with hover/press scale feedback.
- Social authentication icon buttons for **Google**, **Apple**, and **X (Twitter)**.
- User license agreement link.
- Also contains an earlier commented-out split-panel animated **Login / Register** prototype for reference.

---

## Pages Included

| File | Description | Lines |
| :--- | :--- | ---: |
| `index.html` | Main NFT marketplace landing page (Navbar, Hero, Collections, Top Collections Slider, Discover Items, Speciality) | 643 |
| `Login.html` | Standalone dark-mode Login page with social sign-in buttons (plus commented animated Login/Register draft) | 495 |

---

## Design System

Defined in `NFT.css` and documented in `style-guide.md`:

- **Primary Background:** `#070A29` (deep navy / space dark)
- **Card Surfaces:** `#1B1229` (artwork cards), `--oxford-blue` (`hsla(221, 33%, 15%, 1)`), `--prussian-blue` (`hsla(217, 33%, 17%, 1)`)
- **Accent Colors:** `--prim-color` (`#5c27ff`), `--blue-violet` (`hsla(262, 83%, 58%, 1)`), `--electric-indigo` (`hsla(263, 70%, 50%, 1)`), `--green-cyan` (`hsla(161, 94%, 30%, 1)`), `--maximum-red` (`hsla(0, 72%, 51%, 1)`)
- **Key Gradients:**
  - `--gradient-color`: `linear-gradient(200.28deg, #dec7ff 15.2%, #5c27ff 80.12%)`
  - `--linear-gradient-2`: `linear-gradient(to right, hsla(262, 83%, 58%, 1), hsla(0, 72%, 51%, 1))`
- **Typography:**
  - Google Fonts: `Red Hat Display`, `Poppins`, `Kaushan Script`, `Urbanist`
  - Local custom font: `Conthrax` (`@font-face` for `Conthrax Bold` and `Conthrax Light`, plus 12 additional weights/italics in `Conthrax-Font/`)
- **Keyframe Animations:** `bid` (floating up/down), `name` (counter-phase float), `glow` (pulsing search input border)
- **Responsive Breakpoints:** `575px`, `768px`, `900px` (mobile menu), `992px`, `1200px`

---

## Tech Stack & Libraries

| Category | Technology / Library | Usage |
| :--- | :--- | :--- |
| Markup | **HTML5** | Semantic structure for marketplace & login pages |
| Styling | **CSS3** (Custom Properties, Grid, Flexbox, Keyframes, Media Queries) | Dark theme, responsive grids, hover & float animations |
| Scripting | **JavaScript (ES6)** | Typed.js hero animation; drafted scroll header, menu toggle & slider logic |
| Animation | **Typed.js v2.0.10** (CDN) | Dynamic cycling hero text (`NFTs`, `Arts`, `Music`) |
| Carousel | **Swiper v11.0.5** (CDN) | Linked CSS/JS bundle available for slider enhancement |
| Icons | **Remix Icon v4.6.0** & **Ionicons v5.5.2** (CDN) | Navigation, wallet, bid, timer, checkmark, and arrow icons |
| Fonts | **Google Fonts** + **Conthrax OTF** | Display, body, and script typography |

---

## Project Structure

```text
Raremints/
├── index.html              # Main marketplace landing page
├── Login.html              # Standalone login UI page (+ commented animated draft)
├── NFT.css                 # Primary stylesheet & design tokens (951 lines)
├── NFT.js                  # Typed.js setup & commented WIP interactions (104 lines)
├── favicon.svg             # Site favicon
├── Men.jpg                 # Root copy of hero artwork
├── style-guide.md          # Color, typography, shadow & spacing reference
├── index.txt               # Reference copy from the Metalink template
├── Conthrax-Font/          # 14 Conthrax OpenType font files (ExtraLight–Heavy)
├── Images/                 # 139 visual assets (artworks, avatars, GIFs, SVGs, icons)
└── assets/
    ├── css/style.css       # Empty section-commented template stylesheet
    ├── js/script.js        # Empty placeholder script
    └── images/             # 23 showcase images, avatars, logos, app store badges
```

---

## Asset Inventory

- **`Images/` (139 files):** Digital artworks (`art_01.jpg`–`art_08.jpg`, `anime-*`, `doodle-*`, `monkey-*`, `porsche-*`, `robot-*`), animated GIFs (`BrightCalavera.gif`, `SoulScape.gif`, `avatar-6.gif`, `showcase-6.gif`, `showcase-8.gif`), avatars, hero visuals, wallet provider SVGs (`wallet-01.svg`–`wallet-05.svg` + light variants), brand logos, team portraits, feature icons (`icon-1.svg`–`icon-4.svg`), and decorative SVG shapes.
- **`assets/images/` (23 files):** Marketplace showcase artworks (`showcase-1.jpg`–`showcase-8.gif`), avatars (`avatar-1.jpg`–`avatar-8.jpg`), `ethereum.svg`, `logo.svg`, `logo-small.svg`, `appstore.png`, `playstore.png`, and `profile.jpg`.
- **`Conthrax-Font/` (14 files):** Full Conthrax family (ExtraLight, Light, Book, Regular, SemiBold, Bold, Heavy — regular & italic `.otf`).

---

## Getting Started

No build step or package manager is required.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/BhalodiaDivya/Raremints.git
   cd Raremints
   ```
2. **Open in a browser:**
   - Open `index.html` directly in your browser, **or**
   - Use VS Code **Live Server** (recommended for smooth local asset loading).
3. **Preview the login screen:**
   - Open `Login.html` in your browser.

---

## Current Status & Known Notes

This project is a **work-in-progress frontend UI showcase** (static mockup without backend, wallet connection, or smart contract integration). A few cleanup items worth noting for future updates:

- `index.html` uses backslashes (`Images\...`) for several image paths in the hero and collections sections; changing them to forward slashes (`Images/...`) improves cross-platform/Linux hosting compatibility.
- Slider controls, sticky header behavior, and mobile menu toggle logic in `NFT.js` are drafted and currently commented out.
- `index.html` has minor placeholder/typo items to polish (`Currebt Bid`, `Geniun Undead #3902`, `truely`, repeated card metadata, placeholder Lorem Ipsum text in Speciality cards, and a duplicate `<title>` tag).
- `NFT.js` is currently included twice in `index.html` (once at the top of `<body>` and once at the bottom).
- Some template assets and planned sections referenced in `index.txt` (Creators/Sellers, Q&A, Contact, Newsletter, Footer) are not yet built into `index.html`.
- `style-guide.md`, `assets/css/style.css`, and `index.txt` reference the *Metalink* NFT template (by `codewithsadee`) used as design inspiration/starting structure.

---

## Portfolio Project Details (Ready to Paste)

### Title
**RareMints — NFT Marketplace Frontend UI**

### Tagline
A sleek, dark-themed NFT marketplace landing page featuring animated hero cards, curated collections, live-style bidding grids, and a standalone login interface.

### Short Summary (for Project Cards)
Designed and built **RareMints**, a responsive NFT marketplace UI using HTML5, CSS3, and vanilla JavaScript. Combines a deep-space dark theme, violet gradient accents, Typed.js animations, staggered artwork grids, auction bidding cards with countdown badges, and a glowing authentication screen.

### Role & Timeline
- **Role:** Frontend Developer & UI Designer (Solo Project)
- **Type:** Personal Frontend / UI Design Project
- **Stack:** HTML5, CSS3, JavaScript, Typed.js, Swiper, Remix Icon, Ionicons

### Project Overview (for Portfolio Details Page)
RareMints is a frontend concept for a modern digital collectibles marketplace where users can discover, explore, and browse NFTs, digital art, and music. The goal of the project was to create an immersive, Web3-inspired dark interface using pure HTML, CSS, and lightweight JavaScript libraries—focusing on visual hierarchy, smooth micro-interactions, custom gradients, and responsive multi-column grids.

### Key Highlights / Features Built
- **Animated Hero Experience:** Dynamic headline powered by Typed.js (`NFTs`, `Arts`, `Music`) paired with layered translucent artwork frames and floating counter-animated bid and creator badges.
- **Responsive Navigation & Glowing Search:** Custom gradient brand wordmark, glowing focus-state search bar, wallet button, and mobile-ready hamburger menu drawer.
- **Staggered Collections Grid:** 4-column asymmetric artwork showcase with alternating vertical offsets and zoom-on-hover image transitions.
- **Top Collections Slider Layout:** Responsive card slider structure featuring verified creator avatars, item counts, and arrow navigation.
- **Discover Items Bidding Grid:** 8 NFT cards displaying static and animated GIF artworks, hover-reveal Bid buttons, ETH pricing/highest bid metadata, and gradient countdown pill badges.
- **Interactive Speciality Section:** 4-card feature grid with gradient SVG icon badges that perform a 360° Y-axis flip on hover and reveal oversized index numbers.
- **Standalone Dark Login Page:** Dedicated authentication UI featuring purple glow inputs, gradient submit CTA, and social sign-in buttons (Google, Apple, X).

### Design Decisions
- **Color Palette:** Deep navy background (`#070A29`) chosen to make vibrant NFT artworks and violet/indigo gradients (`#5c27ff` → `#dec7ff`) pop with strong visual contrast.
- **Typography:** Paired clean sans-serif fonts (`Red Hat Display`, `Poppins`, `Urbanist`) with `Kaushan Script` for brand personality and the futuristic `Conthrax` font family for Web3 styling.
- **Motion & Feedback:** Kept interactions snappy using pure CSS transitions and keyframe animations (`bid`, `name`, `glow`, 3D icon rotation) to maintain lightweight performance.

### What I Learned / Challenges
- Designing a consistent CSS custom-property system (colors, shadows, radii, typography scale, spacing) across multiple marketplace sections.
- Handling overlapping absolute-positioned UI elements (floating hero badges, hover-reveal bid buttons, countdown pills, and overlapping creator avatars).
- Structuring responsive CSS Grid and slider layouts using `--slider-item` custom properties across desktop, tablet, and mobile breakpoints.

### Future Improvements
- Enable and complete the interactive slider, mobile drawer toggle, and live countdown timers in JavaScript.
- Normalize all image paths to forward slashes and polish copy/metadata across discover and speciality cards.
- Add the remaining planned marketplace sections: Top Creators, FAQ accordion, Contact, Newsletter, and Footer.
- Connect interactive Wallet modal and dynamic NFT filtering/search.

### Links
- **GitHub Repository:** `https://github.com/BhalodiaDivya/Raremints`
- **Live Demo:** *(Add your GitHub Pages / Vercel / Netlify URL here)*

---

## Author

**Divya Bhalodia** (`@Divya2208`)
- GitHub: [@BhalodiaDivya](https://github.com/BhalodiaDivya)
