# Soluções Aquáticas — one-page website

React + Vite + Tailwind CSS v4 + GSAP. Portuguese (pt-PT). No backend, no e-commerce.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
```

## What to edit

Everything editable lives in **`src/data/siteData.js`**: company name and logo, contacts, social links,
navigation, hero text, the five services, the gallery and the About text.

| To change | Do this |
|---|---|
| Company name / logo | `company.name`, `company.logo` (e.g. `/images/logo.svg`). Also update the `<title>` and Open Graph tags in `index.html`. |
| Contacts | Fill `contact.*`. Empty fields are hidden. "Contacte-nos" uses WhatsApp, else email, else phone, else scrolls to the footer. |
| Hero video | Put the file at `public/videos/aquarium-background.mp4`. Until then (or if autoplay is blocked, or the visitor prefers reduced motion) the still `public/images/aquarium-hero.webp` is shown. |
| Service / gallery photos | Replace the files in `public/images/services/` and `public/images/gallery/` (same names), or edit the paths in `siteData.js`. Add or remove gallery items in the same list. |
| Gallery note | Set `gallery.illustrative` to `false` once every image is a real photograph of your work. |

## Placeholders to replace

All images in `public/images/` are **generated illustrations**, not photographs and not company work.
Replace them with real photographs before publishing. Recommended: WebP, hero 1920×1080, service and
gallery images at least 1200 px wide. After deployment, make `og:image` in `index.html` an absolute URL.

## Notes

- Fonts (Bricolage Grotesque, Figtree) are self-hosted through `@fontsource`, so no Google Fonts request.
- Scroll reveals use GSAP and are disabled under `prefers-reduced-motion`.
