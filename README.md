# MoreFusion.in

Futuristic, high-performance, blog-first website reimagining content delivery through advanced UI/UX and morphism design systems.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS 4.0
- **Animations**: Framer Motion & GSAP
- **3D**: Spline (Lazy loaded)
- **Content**: MDX with Frontmatter
- **Deployment**: Netlify (Static Export)

## 🎨 Design System: Four Morphism

1. **Glassmorphism**: Primary style for navigation and content cards.
2. **Neumorphism**: Used for interactive elements and depth.
3. **Liquid Morphism**: Accent animations and organic shapes.
4. **Skeuomorphism**: Subtle realistic textures for quotes and metadata.

## 📂 Project Structure

- `/src/app`: Routing and page components.
- `/src/components`: UI components (layout, blog, ui, animation).
- `/src/content/blog`: MDX blog posts (chronological structure).
- `/src/lib`: Utilities for SEO, data fetching, and search.
- `/src/styles`: Global CSS and morphism definitions.

## 🛠️ Development

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production (Static Export)
pnpm build
```

## 🤖 Agent Skills (Antigravity + Codex CLI)

This repo supports a project-local skill library in `morefusion-blog/.agents/skills/`.

```powershell
cd morefusion-blog
.\scripts\setup-agent-skills.ps1
```

Reduced preset (optional):

```powershell
.\scripts\setup-agent-skills.ps1 -Reduced
```

## 🌐 SEO & Performance

- Chronological URL structure: `/blog/[year]/[month]/[day]/[slug]`
- Optimized images with Next/Image
- Dynamic Sitemap and Robots.txt
- High Lighthouse scores target (>90)

## 🚀 Deployment

The project is pre-configured for **Netlify**.
- Build Command: `pnpm build`
- Publish Directory: `out`
- Config: `netlify.toml`
