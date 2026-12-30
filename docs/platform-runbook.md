# MoreFusion platform runbook

## Local development

Use Node.js 24 and pnpm 11. From the checkout, run:

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm build
pnpm dev
```

Copy `.env.example` to `.env.local` for integration work. Bundled articles and free utilities run without credentials. Studio and the reader accounts require a Supabase project. The store checkout requires separate Razorpay test credentials.

## Supabase setup and import

1. Create or select an isolated Supabase test project. Apply the versioned files in `supabase/migrations/` using the Supabase CLI migration workflow. Use Supabase's migration history so each schema change runs once.
2. Set the project URL and publishable API key in the application environment. Set the service-role key as a server-only secret for importing articles, persisting contact and newsletter requests, and processing payments. Avoid exposing it to client code, build previews, or browser logs.
3. In Supabase Authentication, enable email/password confirmation and TOTP. For the sign-up confirmation template, use `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}`. Set Site URL to the relevant deployment. Configure SMTP before accepting real website registrations.
4. Create or invite the first editor in Supabase Authentication. A database owner adds that specific UUID to `public.studio_admins` once. At `/admin`, the editor signs in and enrolls or verifies a TOTP factor. The database independently checks both role membership and MFA for protected actions.
5. Run `pnpm import:articles` to validate the routes and publication dates. Run `pnpm import:articles --apply` against the verified target to add the 54 bundled articles. Repeat runs keep existing CMS revisions and titles. Imported articles keep their established URLs and remain published. When the saved body matches the bundled source, the site renders the trusted original MDX.
6. For an isolated test database use `psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f supabase/tests/platform.sql`. The test uses fixed fixture IDs and rolls back on success. Use an empty test project.

## Studio workflows

- **Articles** · Open `/admin` and choose New article. Enter the category and stable article slug, write or paste into the visual editor, upload a cover, set alt text and SEO fields, and preview. Choose draft, publish now, or schedule in UTC. The browser saves unsent body edits for the current tab. Server saves keep a revision snapshot. Use the Markdown view before changing an imported article with custom MDX components, which are supported by the bundled original.
- **Comics** · Open Comics and products, then create a series. Add a chapter with image files or an 8 MB ZIP/CBZ. Individual images can be moved up or down with keyboard-accessible controls. An archive is naturally sorted and saved as a draft for inspection. A chapter can be free or linked to a store product. Preview the chapter and publish or schedule it. Private storage retains originals and serves WebP derivatives with temporary links. Readers can save their place and bookmark a series. Browser controls cannot prevent screenshots or copies of artwork a reader can see.
- **Products** · From Comics and products, create a product with a stable slug, description, INR price in paise, and a private file up to 8 MB. Publish it, save a draft, or set a schedule later. Test purchases appear under the customer's account, where a paid order grants a short-lived download URL. Store and own the original digital files separately from the hosting provider.
- **Tools** · Use the Tool directory panel to edit directory copy and choose featured tools. Executable tool logic is versioned with the application.
- **Inbox and activity** · Check recent contacts, subscribers, and test orders. Download the subscriber CSV from the authenticated activity page.

## Razorpay test mode

Set `RAZORPAY_KEY_ID` to a test key and configure both Razorpay secret variables server-side. Set up a Razorpay test webhook at `/api/payments/razorpay` for `payment_link.paid` and `refund.processed`. Checkout uses hosted Payment Links. A signed event and verified server API payment response are required before access changes. A full refund revokes future downloads and premium page requests. Previously issued URLs expire according to their configured lifetime.

On an isolated deployment, test one successful payment, one abandoned or failed payment, a duplicate webhook, and a full refund. Check the account library after each event. The implementation accepts test keys only.

## Staging and recovery

- Keep the current deployment and production backups. Use a separate Supabase test project and set `MOREFUSION_STAGING=1` before building a staging preview. The build adds a site-wide noindex response header.
- The existing Netlify Next.js configuration can serve the full application. This change uses Supabase Storage alongside PostgreSQL to keep auth and asset policy in one service. Cloudflare Workers and R2 would require separate hosting and asset-integration validation.
- Point the comics host at the same application only when approved. A host-based rewrite serves the comics catalog at the subdomain root, and the same catalog is available at `/comics`. Keep DNS and email settings intact.
- Back up PostgreSQL with the Supabase backup/export workflow. Export storage objects independently, retaining bucket names, object paths, and access settings. Keep credential configuration in the provider's secret store.
- Restore into a separate test project first. Verify user identities, article counts and paths, product and order relationships, private object paths, storage policy, and one successful test-mode purchase before switching app configuration. Keep the previous app deployment available as a rollback target.
- Hosting and Supabase may fit free tiers at low usage. Backups, media storage and egress, SMTP, and any eventual payment fees depend on usage and provider terms. Check current quotas and India payment pricing before production. The branch incurred no paid subscriptions.

The live domain, Search Console, provider credentials, DNS, and production deployment are owner-controlled. See `IMPLEMENTATION_STATUS.md` for implementation and verification gaps.

## Local QA and optional scripts

The build and development commands stage PDF.js under public/vendor/pdfjs.
Run npm run prebuild first if starting Next.js directly instead of using the
package scripts. This worker is served by MoreFusion; documents stay in the
browser during conversion.

NEXT_PUBLIC_ENABLE_ADS and NEXT_PUBLIC_ENABLE_ANALYTICS default to disabled.
Set the corresponding flag to 1 before a build when intentionally enabling it.

For Chromium QA, start the production build on port 3100, install Playwright in
a separate test environment, and set MOREFUSION_PLAYWRIGHT to that package's
absolute directory. From the checkout, run node scripts/browser-audit.mjs.
Set MOREFUSION_QA_URL for a different localhost address and
MOREFUSION_CHROME_CHANNEL for another installed Chromium browser. The audit
blocks external browser requests and writes screenshots and JSON evidence.
