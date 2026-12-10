# lenouai.com

The **LeNou Technologies** company website: Home (our three apps: LeNouAI, LeNouPOS, MyLeNou), About, Support, Contact, Privacy Policy and Terms of Service. Before 10/12/2026 this was the LeNouAI site; the LeNouAI pages (Home, About, Guide) now live at **app.lenouai.com** (repo `lenou-technologies/lenouai-app-website`).

- These addresses must keep working: the App Store and Google Play listings of LeNouAI and the Twilio toll-free number (855) 536-6824 point at `lenouai.com/support`, `/contact`, `/privacy` and `/terms`. Support must keep the phone number and the text-message note (`SmsNote` in `src/components/site.tsx`). `/guide` sends the browser to app.lenouai.com/guide (`redirect` in `src/config/page-meta.json`).
- React + Vite, prerendered to plain HTML (`scripts/finalize-static.mjs`), so every page works without JavaScript and search engines can read it. Fonts (Inter, Cormorant Garamond) are served from this site, not from Google.
- No database, no secrets, no sign-in, no trackers.
- Every push to `main` builds the site and publishes it on **GitHub Pages** (`.github/workflows/deploy.yml`). The custom domain is `lenouai.com` (`public/CNAME`); DNS stays at Porkbun. Never delete the `google-site-verification` TXT record there (Google Play Console uses it).
- Company details and emails: `src/config/site.json`. App links: `APPS` in `src/components/site.tsx` (MyLeNou points at its App Store page until my.lenouai.com exists). Page titles: `src/config/page-meta.json`. Policies: `src/pages/privacy.tsx`, `src/pages/terms.tsx`.

Local: `npm install`, then `npm run dev` (or `npm run build` → `dist/public`).
