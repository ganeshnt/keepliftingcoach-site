# keepliftingcoach.com

Static website for **Keep Lifting: Strength Coach**, an iPhone app ("Lift smart, lift long").

- `index.html`: home page
- `privacy.html`: privacy policy (the App Store Privacy Policy URL)
- `support.html`: support and FAQ (the App Store Support URL)
- `404.html`, `style.css`, `CNAME`
- Brand (1.0 icon, "up arrow in the kettlebell", orange #FF9500 to #E8590C): `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `og-image.jpg` (1200x630 share image)
- `img/`: app screenshots for the home page (persona Alex, no personal data)
- App Store badge: not yet; the home page has two `APP STORE PLACEHOLDER` comments to replace when 1.0 is live

Plain HTML and CSS plus one small first-party script (`carousel.js`, progressive enhancement for the swipe carousels: dots, arrows, mouse drag, keys; no libraries, no network requests, no cookies, no storage). No build step, no external resources. Served by GitHub Pages from `main` at the repository root, at https://keepliftingcoach.com.

To preview locally: `python3 -m http.server` in this folder, then open http://localhost:8000.
