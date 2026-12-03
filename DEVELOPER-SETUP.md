# Web Base — Developer Guide

A Next.js + Supabase application. The member-facing product is intentionally limited to the core workflow: activate an asset, publish a money page, generate Pinterest traffic, and review results. Premium modules, promotional banners, exclusive offers, and member support-contact surfaces are disabled in this build.

## 1. Run locally

```bash
cp .env.local.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

For local development only, `DEV_BYPASS_AUTH=true` can bypass sign-in. Remove it before production.

## 2. Configure Supabase

Create a Supabase project, then copy its project URL and anon/publishable key from **Project Settings → API** into `.env.local`:

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/publishable key |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` locally; production domain after launch |
| `NEXT_PUBLIC_PRODUCT_NAME` | `Web Base` |

Apply the migrations in `supabase/migrations/` using `supabase db push` or the Supabase SQL Editor. Follow [SUPABASE_AUTH_SETUP.md](./SUPABASE_AUTH_SETUP.md) to configure authentication redirects and email templates.

## 3. Product configuration

The main configuration files are:

| File | Purpose |
|---|---|
| `src/config/brand.config.ts` | Product name, logo, colors, fonts, metadata |
| `src/config/features.config.ts` | Enabled feature allowlist; premium-tier features are blocked centrally |
| `src/config/navigation.config.ts` | Sidebar and mobile navigation |
| `src/config/training.config.ts` | Academy video IDs and descriptions |
| `src/config/faq.config.ts` | Member-facing FAQ |
| `src/config/dashboard.config.ts` | Dashboard intro videos and copy |

The current logo files are in `public/` and `brand-assets/`. The build pre-hook copies the committed files from `brand-assets/` into `public/`.

## 4. Enabled member workflow

The current `enabledFeatures` allowlist in `src/config/features.config.ts` controls the visible and accessible member features. Do not enable additional modules without reviewing their pages, navigation entries, and API guards.

The core member flow is:

1. `/activate` — activate a product or asset.
2. `/money-page/[id]` — preview, edit, and publish the money page.
3. `/traffic` — generate Pinterest traffic assets.
4. `/results` — review tracked visits and affiliate clicks.
5. `/training` — core tutorials, FAQ, quick reference, and launch checklist.

Premium feature routes are blocked by `FeatureGuard`. The removed support pages redirect to the FAQ; the former promotional training route redirects to the dashboard.

## 5. Environment variables and integrations

Copy the variable names from `.env.local.example`. Add API keys only for integrations used by enabled features. Never commit `.env.local`, service-role keys, or other secrets.

For production, set `NEXT_PUBLIC_APP_URL` to the live Web Base domain, configure that same domain in Supabase **Authentication → URL Configuration**, and remove `DEV_BYPASS_AUTH`.

## 6. Build and deploy

```bash
npm run build
npm start
```

The app can be deployed to a Node-compatible host or through the included `Dockerfile`. Configure the production environment variables, apply Supabase migrations, and verify signup, login, password recovery, asset activation, publishing, traffic generation, and results before launch.

## 7. Handoff checklist

- [ ] Production domain is configured in `NEXT_PUBLIC_APP_URL` and Supabase Auth.
- [ ] `DEV_BYPASS_AUTH` is disabled.
- [ ] Production Supabase environment variables are present.
- [ ] All migrations are applied.
- [ ] `npm run build` passes in the deployment environment.
- [ ] Signup, login, password recovery, and sign-out work.
- [ ] The core asset → money page → traffic → results workflow is tested.
- [ ] The Web Base wordmark and favicon are visible on desktop and mobile.

## Project structure

```text
src/
  app/          # Next.js routes and API endpoints
  components/   # Shared application shell and UI
  config/       # Brand, features, navigation, dashboard, and training content
  features/     # Feature-specific pages and logic
  lib/          # Supabase, auth, and shared application utilities
supabase/
  migrations/   # Database migrations
public/         # Logo, favicon, and static assets
brand-assets/   # Source logo files used by the build pre-hook
```
