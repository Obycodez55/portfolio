# obycodez.com

Adebayo Obikoya's portfolio: a backend and product engineer in Ibadan, Nigeria.

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4 and Motion. A few effects are adapted from [Aceternity UI](https://ui.aceternity.com) (Dotted Glow Background, Pointer Highlight, Timeline, Terminal, Glowing Effect). Every animation honours the "reduce motion" setting.

The 2024 version of the site is kept at the `v1-2024` tag.

## Run it

```bash
npm install
npm run dev
```

`npm run build` checks types and builds every page statically.

## Edit the content

- `content/site.ts`: name, links, jobs, testimonials, fun projects, posts and interests
- `content/projects.ts`: the featured projects and their case studies
- `public/images/`: photos and screenshots

## Layout

- `app/page.tsx`: the home page
- `app/projects/[slug]/page.tsx`: case study pages, one per project
- `app/opengraph-image.tsx`, `app/projects/[slug]/opengraph-image.tsx`: link preview images
- `components/motion/`: the animated pieces (hero dot field, headline, terminal, ledger transfer, border glow, reveals)
