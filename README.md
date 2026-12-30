# MoreFusion

MoreFusion combines an independent journal, original comics, and browser tools. The application uses the Next.js App Router. Bundled articles use MDX, and Supabase supplies optional content management, accounts, and storage.

## Run locally

Use Node.js 24 and pnpm 11 for the verified setup.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. Bundled articles and browser tools work without credentials. Copy `.env.example` to `.env.local` when setting up an isolated Supabase environment for publishing or accounts. See the [platform runbook](docs/platform-runbook.md) for schema setup, Studio, comics, account access and Razorpay test mode.

```sh
pnpm test
pnpm build
pnpm start --port 3100
```

The package scripts stage the PDF.js browser assets before development and builds. Netlify configuration is in `netlify.toml`.

## Source and verification

- `src/app` contains routes, server actions, sitemap and metadata.
- `src/components` contains the public interface and tool implementations.
- `src/content/blog` contains bundled articles. The established article shape is `/blog/[category]/[slug]`.
- `supabase/migrations` contains the schema and access policies.
- [Redesign verification](docs/Redesign-Verification.md) lists the measured results and what still needs a staging check.
- [Launch plan and references](docs/MoreFusion-Launch-Plan.md) are separate from the application.

