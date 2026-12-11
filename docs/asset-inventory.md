# Asset Inventory — The Florida Hamlets HOA Prototype

Inspected source domain: `https://thefloridahamlets.com/` (inspected on 2026-12-11).

| Asset Name | File Type | Original Source URL | Local Prototype Path | Intended Use | Device Suitability | Notes |
|---|---|---|---|---|---|---|
| Primary Horizontal Logo | PNG | `https://thefloridahamlets.com/airo-assets/images/logo/horizontal` | `/assets/logos/logo-horizontal.png` | Site header, login, portal header | Desktop & Mobile | Reused directly from live site |
| Light Horizontal Logo | PNG | `https://thefloridahamlets.com/airo-assets/images/logo/horizontal/light` | `/assets/logos/logo-horizontal-light.png` | Dark/blue footer & dark surfaces | Desktop & Mobile | Reused directly from live site |
| Community Entrance Hero | PNG | `https://thefloridahamlets.com/airo-assets/images/pages/home/hero` | `/assets/images/hero.png` | Framed hero/story cards (`697×671` native) | Desktop & Mobile | Reused directly from live site; best suited for framed cards |
| Neighborhood Community Photo | JPG | `https://thefloridahamlets.com/airo-assets/uploads/pages-home-about-community-526d68a3.jpg` | `/assets/images/about-community.jpg` | Full-width panoramic hero & About showcase (`3840×2880` 4K UHD) | Desktop & Mobile | Reused directly from live site; high-res 4K |
| Site Favicon | ICO | `https://thefloridahamlets.com/favicon.ico` | `/favicon.ico` | Browser tab icon | All | Reused directly from live site |
| Typography: Playfair Display & Source Sans 3 | Web Font (Google Fonts) | Extracted from `thefloridahamlets.com/assets/index-DJroynaK.css` | Loaded in `src/styles/typography.css` | All headings (`Playfair Display`) & body/UI (`Source Sans 3`) | All | Identical font family across Version A & Version B |
| Brand Color Tokens | CSS Custom Properties | Extracted from `thefloridahamlets.com/assets/index-DJroynaK.css` | `src/styles/index.css` & `tailwind.config.js` | Primary `#1B2A4A`, Banner/Accent `#428CD6`, Warm Background `#FAF7F2`, Muted `#EFEBE4` | All | Preserved across both versions |
