# ZM Associates — Asset Upload Guide

Drop your brand files, project brochures, payment plans, location maps, and site photographs into the folders below. Once your files are in place, let your agent know **"I have added the pictures"** (along with your social media URLs if ready), and they will be scanned and wired into the project cards, brochure viewers, payment plan tables, and gallery filters.

---

## 1. Brand Assets (`/public/brand/`)
Place official company visuals here using the exact filenames below:

| File Path | Purpose | Recommended Format |
| :--- | :--- | :--- |
| `/public/brand/zm-logo.png` | Official ZM Associates logo (used in Header & Footer) | Transparent PNG, horizontal aspect ratio |
| `/public/brand/ceo-portrait.jpg` | Portrait of Chief Executive **Muhammad Younas Shahzad** (used on About & Contact pages) | JPG or PNG, 3:4 or 1:1 portrait |

---

## 2. Project Media (`/public/projects/<slug>/`)
Drop ready-to-display web images (`.jpg`, `.jpeg`, `.png`, `.webp`) directly into the matching project folder:

* **`/public/projects/mgh-pakistan/`** — Mangla Greens Housing (MGH Pakistan) brochures, site photos, roadmaps, and payment plans.
* **`/public/projects/nova-homes/`** — Nova Homes (DMB International) brochures, 3-year & 4-year payment plans, villa elevations, and location maps.
* **`/public/projects/inmol-housing/`** — Inmol Housing Society brochures, payment plans, and site photos.

### Naming Tip (Optional)
Using descriptive prefixes makes automatic categorization even cleaner:
* `hero-...` or `cover-...` → Primary project cover image
* `brochure-...` → Official brochure pages
* `payment-plan-...` → Payment schedule graphics
* `map-...` → Location / connectivity maps
* `site-...` → On-ground development & site photos

---

## 3. Raw Source Files (`/docs/projects/<slug>/`)
If you have raw PDFs, high-resolution scans, WhatsApp exports, or unedited documents that need to be converted or organized before publishing to `/public/projects/...`, drop them in:
* `/docs/projects/mgh-pakistan/`
* `/docs/projects/nova-homes/`
* `/docs/projects/inmol-housing/`

---

## 4. Social Media Links
When you are ready to connect your social accounts, either paste the URLs directly into `src/data/siteConfig.ts` under `socialLinks`, or share them in chat so they can be updated automatically.
