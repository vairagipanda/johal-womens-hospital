# Jogal Women's Hospital — Web Platform

An iOS-friendly, 3D matte web application for **Jogal Women's Hospital** (Bhuj, Kutch, Gujarat), built to deliver a fast, tactile, mobile-first experience for patients exploring maternity, gynecology, IVF & infertility, endoscopy, and preventive healthcare services—backed by a full Supabase CMS and appointment booking system.

**Live Site:** [johal-womens-hospital.netlify.app](https://johal-womens-hospital.netlify.app)

---

## Purpose

- **Patient-First Healthcare Discovery:** Present hospital services, specialist doctors, preventive health checkup packages, patient testimonials, health blog articles, and facility gallery in a calm, high-trust interface.
- **Seamless Appointment Booking:** Allow patients to book consultations directly online with preferred doctor, date, and time slot.
- **iOS-Friendly Mobile Ergonomics:** Designed specifically for effortless one-handed mobile browsing with an iOS-style frosted bottom tab dock, `44px+` touch targets, `16px` recessed inputs (preventing iOS Safari auto-zoom), and `viewport-fit=cover` safe-area handling.
- **Hospital Admin CMS:** Provide staff with an authenticated dashboard (`/admin`) to manage appointments, hero sliders, services, doctors, testimonials, gallery items, blog posts, health packages, FAQs, and site settings.

---

## Tech Stack

- **Frontend Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Routing:** React Router DOM v7
- **Icons:** Lucide React
- **Styling:** Custom iOS 3D Matte Design System (`src/index.css`)
  - Soft-matte grouped surfaces (`#F2F2F7` / `#ECECF3`) with top-left inner highlights and ambient/contact 3D elevation
  - Tactile 3D matte pill buttons with spring press physics
  - Frosted-glass sticky navbar & mobile iOS bottom tab bar
  - `prefers-reduced-motion` accessibility support
- **Backend & Auth:** Supabase (`@supabase/supabase-js`) — PostgreSQL, Row-Level Security, and Supabase Auth (`supabase-migration.sql`)
- **Hosting & CI/CD:** Netlify (`netlify.toml` with SPA `/* -> /index.html` routing)

---

## Application Routes & Features

### Public Pages
| Route | Page | Description |
| :--- | :--- | :--- |
| `/` | Home | Dynamic hero slider, stats bar, featured services, about preview, testimonials, and why-choose-us cards |
| `/about` | About | Hospital story, mission, vision, key metrics, and patient reviews |
| `/services` | Services | Expandable treatment & specialty cards |
| `/doctors` | Doctors | Specialist profiles with qualifications, experience, and booking links |
| `/packages` | Health Packages | Preventive women's health checkup plans with feature lists and popular highlights |
| `/blog` | Blog | Published health tips and articles |
| `/blog/:slug` | Blog Detail | Full article reader view |
| `/gallery` | Gallery | Category-filtered hospital photo gallery with fullscreen lightbox |
| `/contact` | Contact | Hospital location, map embed, contact info, and appointment booking form |

### Admin Portal
| Route | Description |
| :--- | :--- |
| `/admin` | Supabase Auth login portal (`AdminLogin.tsx`) |
| `/admin/dashboard/*` | Full CMS dashboard (`AdminDashboard.tsx`) for appointments, sliders, services, doctors, testimonials, gallery, blog, packages, FAQs, about content, and site settings |

---

## Local Development & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
Create a `.env` file in the project root with your Supabase project credentials:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Database Setup
Run `supabase-migration.sql` in your Supabase SQL Editor to create the required tables (`hero_sliders`, `services`, `doctors`, `testimonials`, `gallery`, `about_content`, `site_settings`, `appointments`, `blog_posts`, `health_packages`, `faqs`) and policies.

### 4. Run & Build
```bash
# Start development server
npm run dev

# Type-check and build for production
npm run build
```

---

## Author & Developer

Designed and developed by **ABikram Mondal**

- **Website:** [https://abikrammondal.com](https://abikrammondal.com)
- **GitHub:** [@vairagipanda](https://github.com/vairagipanda)
