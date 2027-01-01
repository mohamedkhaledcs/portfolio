# Mohamed Khaled | Portfolio

A calm, cinematic portfolio for Mohamed Khaled, a frontend developer and Computer Science student in Obour, Egypt.

Live: https://mohamedkhaledcs.vercel.app


CV: [mohamed khaled cv.pdf](public/mohamed%20khaled%20cv.pdf), also served at https://mohamedkhaledcs.vercel.app/mohamed%20khaled%20cv.pdf

## Screenshots

<img src="screenshots/hero.webp" alt="Hero section" width="100%">

<img src="screenshots/work.webp" alt="Selected Work gallery" width="100%">

<img src="screenshots/stack.webp" alt="Stack section" width="100%">

## Stack

- Next.js App Router with TypeScript
- Tailwind CSS v4
- GSAP with ScrollTrigger and `@gsap/react`
- Lenis smooth scrolling
- `next/image` for every photo and project preview

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build
npm start
```

## Edit the content

- `src/data/site.ts`: name, links, email, resume, tagline
- `src/data/projects.ts`: projects, ordered best to least, with live and source links
- `src/data/journey.ts`: the timeline
- `src/data/experience.ts`: roles and training
- `src/data/skills.ts`: stack, CS foundations, current focus

Project previews live in `public/projects` as WebP, at 1280 by 800. Photos live in `public/images/mohamed`.

## Sections

Hero, About, Journey, Work, Stack, Experience, Contact, a printable `/resume` page, and a case study page for every project at `/work/[id]`.

## Notes

- Every animation respects `prefers-reduced-motion`.
- The work gallery scrolls horizontally on desktop and snaps on mobile.
- The site has no em dashes anywhere, on purpose.
