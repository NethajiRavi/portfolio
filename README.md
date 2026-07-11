# Nethaji R — Portfolio

A dark-mode, glassmorphism portfolio built with React (Vite), Tailwind CSS, and
Framer Motion. Signature visual: an animated microservices "node network"
graph in the hero, echoing the subject's day-to-day work on service-mesh
backend systems.

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview   # preview the production build locally
```

## Content

All resume content (profile, skills, experience, projects, etc.) lives in one
place: `src/data/data.js`. Edit that file to update the site — no need to
touch components.

Your resume PDF is at `public/Nethaji_R_Resume.pdf` and is wired to the
"Download Resume" button in the hero (`profile.resumeFile` in `data.js`).

## Contact form (EmailJS)

The contact form uses [EmailJS](https://www.emailjs.com) so it works from a
static site with no backend.

1. Create a free account at emailjs.com.
2. Add an Email Service (e.g. Gmail) and note the **Service ID**.
3. Create an Email Template with fields `user_name`, `user_email`, `subject`,
   `message`, and note the **Template ID**.
4. Copy your **Public Key** from Account → API Keys.
5. Open `src/components/Contact.jsx` and replace:
   ```js
   const SERVICE_ID = 'YOUR_EMAILJS_SERVICE_ID'
   const TEMPLATE_ID = 'YOUR_EMAILJS_TEMPLATE_ID'
   const PUBLIC_KEY = 'YOUR_EMAILJS_PUBLIC_KEY'
   ```
   with your real values.

Until these are set, the form shows a friendly fallback message pointing
visitors to your email address directly — it will not silently fail.

## Deploy

### Vercel
Import the repo at vercel.com/new — it auto-detects Vite. No extra config
needed.

### GitHub Pages
Two options are included:
- **GitHub Actions** (recommended): push to `main` and the included workflow
  at `.github/workflows/deploy.yml` builds and deploys automatically. Enable
  Pages → "GitHub Actions" as the source in your repo settings.
- **gh-pages CLI**: update `homepage` in `package.json` to your repo's Pages
  URL, then run `npm run deploy`.

## Tech stack

- React 18 + Vite
- Tailwind CSS (dark mode via class strategy)
- Framer Motion for animation
- react-icons
- @emailjs/browser for the contact form

## Accessibility & performance notes

- Visible focus rings on every interactive element (`focus-ring` utility).
- `prefers-reduced-motion` is respected globally.
- Semantic landmarks (`header`, `main`, `section`, `footer`) and labeled
  icon-only buttons.
- Fonts are preconnected; images are avoided in favor of vector/CSS work to
  keep the bundle light.
