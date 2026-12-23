# HCCF — React + TypeScript SPA

A single-entry React application migrated from the corrected HCCF JavaScript SPA. The application source is now editable TypeScript and TSX, with normal npm dependencies rather than a recovered minified React runtime. The original CSS, images, page content, navigation, WordPress article routes and crowdfunding redirect are retained.

## Local development

Use Node.js 22 and npm. From the project root:

```sh
npm install
npm run dev
```

Open http://localhost:4173. Vite provides hot reload and proxies WordPress requests to the existing WordPress server. The generated `package-lock.json` should be committed to your repository after the first successful install. No lockfile is supplied because npm registry access was unavailable in the migration environment.

```sh
npm run typecheck  # Strict TypeScript check
npm test           # TypeScript check and Vercel configuration tests
npm run build      # TypeScript check and production Vite build (dist/)
npm run preview    # Preview the production build after building
```

## Where to edit

```text
index.html               Single HTML entry point
src/
  main.tsx               React root, router and analytics initialization
  App.tsx                Shared layout and lazy-loaded routes
  components/            Navbar, Footer, BlogSeries, RouteEffects
  pages/                 Individual page components (TSX)
  hooks/useBlogPosts.ts   Shared blog loading lifecycle
  services/              WordPress client, blog normalization, URL config, metadata
  types/blog.ts          WordPress, blog post, saved preview, series types
  styles/site.css        Existing site styles
public/                  Images, fonts, PDF, icons and public static assets
scripts/config.test.mjs  SPA routing and redirect configuration tests
vite.config.ts            Development and preview WordPress proxy
vercel.json               Production SPA routing and WordPress proxy, 301 redirects
```

There is only one HTML document; route content is rendered as React components. Old `/self` and `/gtld-journey` routes redirect to `/self-gtld`. Page-specific metadata is set client-side. No per-article HTML is needed.

## Deploy to Vercel

Replace the old repository contents rather than overlaying files. Import the new project into Vercel using these settings (already supplied in `vercel.json`):

- Framework: Vite
- Root directory: project root
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`
- Node.js: 22.x
- Environment variables: none required

After a successful local build you can also deploy with `npx vercel@latest --prod`.

Add the main site domain and `crowdfunding.<your-domain>` in Vercel and configure DNS as instructed by Vercel. Requests to the crowdfunding hostname receive a 301 redirect to the existing Zeffy donation URL. Vercel preview and localhost donation buttons link directly to Zeffy. The current default canonical host is `hccf.onmy.cloud`; when changing the production domain, update `src/services/siteConfig.ts`, `src/services/routeMetadata.ts`, `index.html`, `public/sitemap.xml` and `public/robots.txt` as appropriate. WordPress remains at its existing independent origin unless you deliberately change it in both `vite.config.ts` and `vercel.json`.

## WordPress and blog series

The typed WordPress client loads paginated REST API results through `/api/wordpress/posts`. It validates core record fields, preserves real posts as authoritative and fills missing known entries with clearly marked saved previews. The five-part series is defined in `src/services/blogData.ts`. The feed and article pages share `useBlogPosts`; the original article styles remain. WordPress HTML rendering assumes the existing trusted CMS origin, as before.

## Migration verification and limitations

- All application TS/TSX files successfully transpiled with TypeScript 5.8.3.
- Strict TypeScript checking passed for the service modules and blog data interfaces.
- Three local configuration tests passed: single entry point, rewrite routing and HTTP 301 rule configuration.
- Chromium in-memory smoke tests passed for the desktop and mobile carousel, persistent navigation, blog scrolling, mocked WordPress responses, offline previews, page routes, all five series articles, and an unknown route. These tests used transpiled TSX with the previous bundled React runtime via an import map and simulated browser location/history. This test harness is not a production dependency.
- The npm registry could not be reached; a full dependency installation, React-library typecheck, Vite production build and live Vercel deployment could not be verified here. Run `npm install`, `npm test` and `npm run build` before production deployment. Live WordPress connectivity also remains unverified.
- The original uncompiled project was not supplied. The TSX is reconstructed from the last corrected SPA. Existing CSS and page content were preserved; some code formatting and the shared blog service were improved. No design overhaul was attempted.
