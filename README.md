# keepliftingcoach.com

Static website for **Keep Lifting: Strength Coach**, an iPhone app with an Apple Watch app ("Lift smart, lift long").

- `index.html`: home page (hero with the App Store badge, the "How it works" carousel, safety panel, "Also in 1.0" tiles, download)
- `support.html`: support centre: getting started, FAQ, contact, bug reports and feature ideas, system requirements (the App Store Support URL)
- `privacy.html`: privacy policy (the App Store Privacy Policy URL)
- `whatsnew.html`: release notes for the public, starting with 1.0
- `404.html`, `style.css`, `carousel.js`, `CNAME`, `robots.txt`, `sitemap.xml`
- Brand (1.0 icon, "up arrow in the kettlebell", orange #FF9500 to #E8590C): `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `og-image.jpg` (1200x630 share image)
- `img/`: app screenshots for the home page (persona Alex, no personal data), and Apple's official "Download on the App Store" badges (`badge-app-store-black.svg` for light mode, `badge-app-store-white.svg` for dark), unaltered, from Apple's marketing tools (toolbox.marketingtools.apple.com). Shown at 50 px tall (Apple's minimum is 40 px), with clear space around them.
- App Store link: https://apps.apple.com/app/id6831456029 (also in each page's Smart App Banner meta and the home page's JSON-LD).

Plain HTML and CSS plus one small first-party script (`carousel.js`, progressive enhancement for the swipe carousels: dots, arrows, mouse drag, keys; no libraries, no network requests, no cookies, no storage). No build step, no external resources. Served by GitHub Pages from `main` at the repository root, at https://keepliftingcoach.com.

When CSS or JS changes, bump the `?v=` on every page (currently `?v=launch1`).

To preview locally: `python3 -m http.server` in this folder, then open http://localhost:8000.

## Launch checklist (1.0)

The 1.0 site lives on the `launch-1-0` branch. `main` keeps the "coming soon" site until launch day.

1. **Wait for the owner to press Release** in App Store Connect (1.0 approved and released).
2. **Check the App Store link works first:** open https://apps.apple.com/app/id6831456029 on an iPhone and on a computer. It must show Keep Lifting: Strength Coach with a Get button (not "not available"). If it doesn't, don't merge yet.
3. **Check support mail forwarding is live:** send a test email to support@keepliftingcoach.com from an outside address and confirm it arrives. The support and privacy pages point to it.
4. **Merge and push:** `git checkout main && git merge --ff-only launch-1-0 && git push origin main` (or open a pull request and merge it).
5. **Check the live site** a few minutes later: https://keepliftingcoach.com, `/support.html`, `/privacy.html`, `/whatsnew.html`, and a missing page for the 404. Tap the badge on an iPhone; Safari should also show the Smart App Banner at the top.
6. Optional: submit `https://keepliftingcoach.com/sitemap.xml` in search engines' webmaster tools.
