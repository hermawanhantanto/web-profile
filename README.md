# Hermawan Hantanto — Portfolio

A single-page portfolio built with **React**, **Vite**, **TypeScript**, and **Tailwind CSS**.

## Getting Started

```bash
cd portfolio
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Build for production

```bash
npm run build
```

The production files will be output to the `dist/` folder.

## Deploy

You can deploy the `dist/` folder to any static host, such as **Vercel**, **Netlify**, or **GitHub Pages**.

## Structure

- `src/App.tsx` — Page layout
- `src/components/` — Section components (Hero, About, Experience, Projects, Skills, Certifications, Community, Footer, Navigation)
- `src/data/portfolio.ts` — All content (projects, experience, skills, contact)
- `src/hooks/useInView.ts` — Lightweight scroll-reveal hook
- `src/index.css` — Tailwind directives + custom theme tokens

## Customization

Edit `src/data/portfolio.ts` to update your information. Theme colors and fonts are defined in `tailwind.config.js` and `src/index.css`.
