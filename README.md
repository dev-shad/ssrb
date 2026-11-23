# SSRB Builders static site

Plain HTML, CSS and JS. No build step, no third-party requests, no cookies.

## Deploy on GitHub Pages
1. Push the contents of this folder to a repo.
2. Settings > Pages > Deploy from branch > main, folder `/ (root)`.
3. Tick "Enforce HTTPS" once the certificate is ready.

## Security
- Strict CSP via meta tag: scripts, styles, images and fonts from `self` only. No inline code anywhere.
- Fonts are self-hosted (Manrope, OFL license). No Google Fonts calls.
- Referrer policy set via meta.
- GitHub Pages cannot send custom HTTP headers. `frame-ancestors`, `X-Frame-Options`, `Permissions-Policy`, COOP and CORP only work as real headers.
- For an A+ on securityheaders.com and Mozilla Observatory, serve the site through Cloudflare (free plan) or Cloudflare Pages / Netlify, which read the included `_headers` file. On Cloudflare in front of GitHub Pages, add the same values as Response Header Transform Rules.

## Editing
- Keep new CSS in `assets/css/style.css` and new JS in `assets/js/main.js`. Do not add `style="..."`, `<style>`, inline `<script>` or `onclick=` or the CSP will block them.
- Replace the photos in `assets/img/` with the same file names.
