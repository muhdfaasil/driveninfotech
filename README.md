# Driven Infotech Solutions — Website

Premium agency website. Plain HTML + CSS + Vanilla JS. No build tools, no npm, no frameworks.

---

## File Structure

```
driveninfotech/
├── index.html                  ← Homepage
├── about.html
├── portfolio.html
├── careers.html
├── contact.html
├── 404.html
├── robots.txt
├── sitemap.xml
├── services/
│   ├── seo.html
│   ├── web-design.html
│   ├── mobile-app.html
│   ├── social-media.html
│   ├── ecommerce.html
│   └── branding.html
└── assets/
    ├── css/
    │   └── main.css            ← All styles (design system + components + pages)
    ├── js/
    │   └── main.js             ← All JavaScript (nav, scroll reveal, forms, WhatsApp)
    └── images/                 ← Add images here (see list below)
```

---

## Deploying to cPanel (Shared Hosting)

1. Log in to your cPanel account.
2. Open **File Manager** → navigate to `public_html/`.
3. If replacing an existing site, back up the old files first.
4. Upload the entire `driveninfotech/` folder contents **directly into** `public_html/` — not as a subfolder inside it. The result should be `public_html/index.html`, `public_html/assets/`, etc.
5. Alternatively, use an FTP client (FileZilla) pointing to the `public_html/` directory and upload all files/folders.
6. Verify the site loads at your domain. No server-side configuration needed.

> **Note:** All paths are relative. No `.htaccess` rewrites are required. The site works as-is on any standard Apache/LiteSpeed shared host.

---

## Required Images

Place all images in `assets/images/`. The HTML references these paths — add real images to activate them.

### Logo

| File | Usage |
|------|-------|
| `logo.svg` or `logo.png` | Replace the CSS text logo in the header. Update `nav-logo` markup in every HTML file. |

### Open Graph / Social Sharing

| File | Size | Usage |
|------|------|-------|
| `og-image.jpg` | 1200×630 px | Shared preview image for all pages (Facebook, LinkedIn, WhatsApp) |
| `favicon.ico` | 32×32 px | Browser tab icon |
| `favicon-192.png` | 192×192 px | Android home screen icon |
| `apple-touch-icon.png` | 180×180 px | iOS home screen icon |

Add the favicon links to every `<head>`:
```html
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/assets/images/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/images/apple-touch-icon.png">
```

### Team Photos (`about.html`)

| File | Notes |
|------|-------|
| `team-ceo.jpg` | MD / CEO |
| `team-cto.jpg` | CTO |
| `team-design.jpg` | Lead Designer |
| `team-seo.jpg` | SEO Strategist |
| `team-content.jpg` | Content Head |
| `team-dev.jpg` | Full Stack Developer |

Recommended: 400×400 px, square crop, WebP format. Replace the `.team-avatar` initials divs in `about.html` with `<img>` tags.

### Portfolio Project Images (`portfolio.html` + `index.html`)

| File | Project |
|------|---------|
| `portfolio-inscon.jpg` | Inscon Industrial Supply |
| `portfolio-oneera.jpg` | Oneera Online Store |
| `portfolio-zeallink.jpg` | Zeallink Education Portal |
| `portfolio-mcbuilders.jpg` | MC Builders & Developers |
| `portfolio-flyaway.jpg` | Fly Away Travels |
| `portfolio-digipulse.jpg` | Digipulse Advertising |
| `portfolio-medivista.jpg` | Medivista Healthcare |
| `portfolio-naturescart.jpg` | NaturesCart Organic Store |
| `portfolio-brightminds.jpg` | BrightMinds Tutoring |
| `portfolio-vertex.jpg` | Vertex Infrastructure |
| `portfolio-wanderlust.jpg` | WanderLust Travel Co. |
| `portfolio-adcraft.jpg` | AdCraft Studios |
| `portfolio-kims.jpg` | KIMS Hospital |
| `portfolio-greenleaf.jpg` | GreenLeaf Organics |
| `portfolio-studybridge.jpg` | StudyBridge Institute |

Recommended: 800×600 px, WebP, under 150KB each. Replace `.project-card-placeholder` divs with `<img>` tags and add proper `alt` text.

### Client Logos (optional, for marquee strip)

The marquee currently uses text client names. If you have client logos, add them as `client-logo-*.svg` files and update the marquee HTML in `index.html`.

---

## Post-Deploy Checklist

- [ ] Replace placeholder logo with actual SVG/PNG logo in all HTML files
- [ ] Add `og-image.jpg` (1200×630) for social sharing previews
- [ ] Add favicon files and link them in `<head>`
- [ ] Upload portfolio images and replace placeholder divs
- [ ] Upload team photos and replace avatar initials
- [ ] Update `sitemap.xml` domain if not `driveninfotech.com`
- [ ] Submit `sitemap.xml` to Google Search Console
- [ ] Verify `robots.txt` at `https://driveninfotech.com/robots.txt`
- [ ] Test contact form mailto links work (mail client opens with correct pre-filled subject/body)
- [ ] Test WhatsApp widget sends to `+91 98465 83115`
- [ ] Test portfolio filter buttons on mobile
- [ ] Test all 11 pages on mobile (375px), tablet (768px), desktop (1280px)
- [ ] Verify Google Maps loads on `contact.html`
- [ ] Run Lighthouse audit — target 90+ Performance, 100 Accessibility
- [ ] Add Google Analytics / Tag Manager snippet to every page `<head>` if needed

---

## Contact Form Notes

All forms use `mailto:` links — no backend or server required.

- **Contact form** → opens mail client addressed to `info@driveninfotech.com`
- **Careers form** → opens mail client addressed to `info@driveninfotech.com` with subject `Job Application: [Position]`
- **WhatsApp widget** → opens `wa.me/919846583115` with pre-filled text

For a proper form backend (no mail client popup), consider:
- [Formspree](https://formspree.io) — free tier, just change `action` to `https://formspree.io/f/YOUR_ID`
- [Web3Forms](https://web3forms.com) — free, no server needed

---

## Design System

Colors, fonts, spacing, and all design tokens are defined as CSS custom properties at the top of `assets/css/main.css`. To change the accent color site-wide, update `--c-accent` only.

```css
--c-bg:           #060E1A   /* Deep navy background */
--c-accent:       #14B8A6   /* Teal — primary brand accent */
--font-display:   'Syne'    /* Headlines */
--font-body:      'DM Sans' /* Body copy */
```

---

## Browser Support

Targets modern browsers (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+). IE is not supported. All animations respect `prefers-reduced-motion`.
