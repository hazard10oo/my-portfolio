# Mohamed Salah | Portfolio

A responsive, single-page personal portfolio built to showcase my projects and skills as a junior frontend developer.

<!-- TODO: add the live demo link here after deployment -->

## Tech stack

- React
- TypeScript
- Tailwind CSS (v4)
- Vite
- lucide-react (icons)
- Git and GitHub

## Features

- Dark, minimal design with a mint accent color
- Single page with smooth-scrolling navigation using anchor links
- Sticky header that highlights the active section while scrolling
- Mobile menu built with React state
- Reusable components, with data kept in separate typed files
- Scroll-reveal animation built with `IntersectionObserver` (no animation library)
- Respects `prefers-reduced-motion`
- Semantic HTML, keyboard focus styles, and ARIA labels

## Run locally

```bash
npm install
npm run dev
```

Other useful commands:

```bash
npm run build
npm run lint
```

## Project structure

```
src/
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── ProjectCard.tsx
│   ├── Services.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   ├── SectionHeading.tsx
│   └── Reveal.tsx
├── data/
│   ├── skills.ts
│   ├── projects.ts
│   └── services.ts
├── App.tsx
├── main.tsx
└── index.css
```

## What I learned

- Building a layout with Tailwind CSS utility classes and a custom theme
- Typing props and data with TypeScript
- Using `useState` and `useEffect` for the mobile menu and active link
- Creating reusable components and rendering lists with `.map()`
- Observing elements with `IntersectionObserver` for scroll animations
- Making a site responsive and accessible
- Working with Git and GitHub, with a commit for each feature
