# FormaDesk

A polished, responsive marketing site for FormaDesk Pro, a fictional modular standing desk. Built with Next.js App Router, React, TypeScript, Tailwind CSS, Lucide, and Zod.

## Screenshots

| Landing page | Product configurator |
| --- | --- |
| ![FormaDesk landing page](./screenshots/01-hero.png) | ![FormaDesk product configurator](./screenshots/02-product-configurator.png) |

| Engineering details | Ergonomics calculator |
| --- | --- |
| ![FormaDesk engineering details](./screenshots/03-engineering-bento.png) | ![FormaDesk ergonomics calculator](./screenshots/04-ergonomics-calculator.png) |

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run lint
npm run build
```

The home page is statically generated. The early-access route validates submissions with Zod and returns a demo confirmation; it does not persist addresses or send email.
