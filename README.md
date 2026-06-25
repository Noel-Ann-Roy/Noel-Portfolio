# Noel Ann Roy — AI/ML Portfolio

A modern, premium dark-mode portfolio built with React, Vite, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS** (styling)
- **Framer Motion** (animations)
- **Lucide React** (icons)

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for production

```bash
npm run build
```

---

## Personalising the Site

### Adding Your Profile Photo

1. Put your photo at `public/profile.jpg` (or `.png`).
2. Open `src/components/sections/Hero.tsx`.
3. Find the comment `// Swap the line above with:` and replace the `<Code2>` icon with:

```tsx
<img
  src="/profile.jpg"
  alt="Noel Ann Roy"
  className="w-full h-full rounded-2xl object-cover"
/>
```

---

### Adding Project Screenshots

1. Put each screenshot in `public/screenshots/` using the project ID as the filename:
   - `public/screenshots/cybershield.png`
   - `public/screenshots/earnings-call.png`
   - `public/screenshots/captchaiq.png`
   - `public/screenshots/loreforge.png`
   - `public/screenshots/tictactoe.png`
   - `public/screenshots/ai-email.png`

2. Open `src/components/sections/Projects.tsx`.
3. For **featured cards** (large), find the comment `HOW TO ADD A SCREENSHOT` and replace the placeholder block with:

```tsx
<img
  src={`/screenshots/${project.id}.png`}
  alt={project.title}
  className="w-full h-full object-cover object-top"
/>
```

4. For **small cards**, find the second `HOW TO ADD A SCREENSHOT (small card)` comment and replace with:

```tsx
<img
  src={`/screenshots/${project.id}.png`}
  alt={project.title}
  className="w-full h-full object-cover rounded-lg"
/>
```

---

### Adding Your Resume

1. Put your resume PDF at `public/resume.pdf`.
2. Open `src/components/sections/Contact.tsx`.
3. Find the `HOW TO ADD RESUME` comment.
4. Change `href="#"` to `href="/resume.pdf"`.
5. Remove the `opacity-50 cursor-not-allowed` classes and the `onClick` handler.
6. Also update the Resume button in `src/components/sections/Hero.tsx` — change `href="#"` to `href="/resume.pdf"` and add `download`.

---

### Adding Project Demo Links

In `src/data/projects.ts`, add a `demo` field to any project:

```ts
demo: 'https://your-demo-url.vercel.app',
```

Then in `src/components/sections/Projects.tsx`, uncomment the demo link block inside the featured card.

---

### Adding More Achievements

Open `src/data/achievements.ts` and add a new object to the `achievements` array:

```ts
{
  id: 'unique-id',
  title: 'Your Badge Title',
  issuer: 'Microsoft', // or 'Google'
  type: 'Badge',       // 'Trophy' | 'Badge' | 'Skill Badge'
  date: 'Jun 25, 2026',
  link: 'https://credential-url',
  category: 'microsoft', // or 'google'
},
```

The counters and grid update automatically.

---

## Folder Structure

```
src/
├── App.tsx                        # Root component
├── main.tsx                       # Entry point
├── index.css                      # Global styles + Tailwind + utilities
│
├── components/
│   ├── Navbar.tsx                 # Fixed top nav + scroll progress bar
│   ├── Footer.tsx                 # Footer + back-to-top
│   ├── ParticleBackground.tsx     # Animated canvas particles
│   │
│   └── sections/
│       ├── Hero.tsx               # Landing / typing animation
│       ├── About.tsx              # Bio + highlight cards
│       ├── Skills.tsx             # Animated skill bars by category
│       ├── Projects.tsx           # Featured + other project cards
│       ├── Achievements.tsx       # Tabbed badge/trophy gallery
│       ├── Education.tsx          # VIT Chennai card
│       └── Contact.tsx            # Contact links + email CTA
│
└── data/
    ├── achievements.ts            # All 24 Microsoft + Google credentials
    ├── projects.ts                # All 6 projects
    └── skills.ts                  # Skill categories + proficiency levels

public/
├── favicon.svg
├── profile.jpg         ← Add your photo here
├── resume.pdf          ← Add your resume here
└── screenshots/
    ├── cybershield.png        ← Add project screenshots here
    ├── earnings-call.png
    ├── captchaiq.png
    ├── loreforge.png
    ├── tictactoe.png
    └── ai-email.png
```

---

## Deploying to Vercel

### Option A — Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts. Vercel auto-detects Vite.

### Option B — GitHub + Vercel Dashboard

1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com) → **New Project**.
3. Import your GitHub repo.
4. Vercel auto-detects Vite. Leave all settings as default.
5. Click **Deploy**.

Every push to `main` triggers a new deploy automatically.

### Vercel settings (auto-detected, no changes needed)

| Setting | Value |
|---|---|
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

---

## License

MIT — use freely for personal portfolio.
