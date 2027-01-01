# AGS Labs website

The AGS Labs product catalog lives at https://agslabs.tech. Each product has its own page, downloads, guide and GitHub support links.

| Page | URL |
| --- | --- |
| Studio homepage | `/` |
| Downloads | `/downloads/` |
| Support | `/support/` |
| Image Studio | `/product/image-studio` |
| GlideYT | `/product/glideYT` |
| Rillboard | `/product/rillboard` |
| Runix | `/product/runix` (also `/runix`) |
| Runix docs | `/product/runix/docs/` |
| Image Studio privacy | `/privacy/` |
| Rillboard privacy | `/rillboard/privacy` |

Run `npm ci` then `npm run dev` from this directory. `npm run build` type-checks the project and builds the static pages into `dist/`. Use `npm run preview` for the production build.

The Vercel project uses the `website` root of `gaffar273/imageStudio` and deploys from `main`. The Vite build has a separate HTML entry for each product so direct visits and link previews have the correct metadata. The short URL `/glideYT` redirects to its product page.

Add product names, artwork, descriptions and walkthrough links in `public/product-catalog.json`. The Products dropdown and homepage share this catalog. For a new product landing page, add its HTML entry, and register the new product HTML input in `vite.config.ts`. Image Studio reads its own GitHub releases. GlideYT serves its Windows installer from a checksum-specific directory under `public/downloads/glideyt/`. When updating it, change the download links and the SHA-256 value on the Windows help page. The Android APK comes from the latest GlideYT GitHub release.

Rillboard serves its Windows setup wizard (`Rillboard-Setup.exe`) and standalone EXE, Debian installer, and portable Linux archive from `public/downloads/rillboard/<version>/`. When replacing the installers, update `rillboardVersion` in `src/products.ts` so the product and downloads pages use the same build.

The signed Android APK lives at `public/downloads/rillboard/android/<version>/Rillboard.apk`. Update `rillboardAndroidVersion` in `src/products.ts` when publishing a new APK.

## Runix documentation

The guides at `/product/runix/docs/` are static HTML pages. Vite renders the local Markdown snapshot in `content/runix` using `runix-docs.ts` and `scripts/runix-docs.html`. The pages and search index are generated locally and ignored by Git.

To refresh the snapshot, run `node scripts/sync-runix.mjs C:/app/runix` from this website with a trusted Runix checkout. Review the Markdown changes and register new articles in the navigation groups. The website's quickstart is maintained separately in `content/runix/index.md`. Restart Vite after editing guides or run `npm run build` to regenerate the pages. No GitHub access is needed to read or search the guides.
