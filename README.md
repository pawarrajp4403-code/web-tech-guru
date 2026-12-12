# WEB TECH SOLUTIONS

> **"We Build Your Digital Future."**
> Creative Digital Agency based in Kagal, Kolhapur, Maharashtra, India.

## Tech Stack
- **Frontend:** React 19, Vite, TypeScript, Tailwind CSS v4
- **Motion & Icons:** Framer Motion, Lucide React
- **Forms & Backend:** Node.js HTTP server (`server/index.mjs` at `/api/contact`), EmailJS (`@emailjs/browser`), or Formspree

## Quick Start (Local)

```bash
npm install
npm run dev
```

To run the production Node.js server locally (serves `dist/` + `/api/contact`):

```bash
npm run build
npm start
```

## Deploying on Render

### Option A: Render Web Service (Recommended — Frontend + `/api/contact` Backend)
Includes `render.yaml` and `.node-version` (`22.14.0`).
- **Runtime:** `Node`
- **Build Command:** `npm install --include=dev && npm run build`
- **Start Command:** `npm start`
- **Health Check Path:** `/api/health`
- **Environment Variables (for Contact Form email delivery):**
  - `RESEND_API_KEY` + `CONTACT_RECIPIENT_EMAIL`, or
  - `ENQUIRY_WEBHOOK_URL`, or
  - `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`

### Option B: Render Static Site (Free Tier, Zero Sleep)
- **Build Command:** `npm install --include=dev && npm run build`
- **Publish Directory:** `dist`
- **Redirects/Rewrites:** `/*` -> `/index.html` (`Rewrite`)
- **Environment Variables:** Set `VITE_EMAILJS_*` or `VITE_FORMSPREE_ENDPOINT`.

## Customization & Pending Verification Checklist

1. **Founder Photographs (`public/images/founders/`)**
   Drop verified portraits into:
   - `public/images/founders/suprit.jpg`
   - `public/images/founders/raj.jpg`
   - `public/images/founders/gurudas.jpg`
   *(While absent, animated circular initials placeholders `SJ`, `RP`, `GL` display automatically without 404 errors.)*

2. **Business Identity & Social Links (`src/data/agencyData.ts`)**
   - Verify Gurudas Lohar's phone number (`8600256378`) in `FOUNDERS`.
   - Set `BUSINESS_CONFIG.officialEmail` once your official domain email is active.
   - Add official agency/founder social URLs (`instagram`, `linkedin`, `github`) when live.
   - Update `public/robots.txt` and `public/sitemap.xml` with your Render/custom domain URL.
