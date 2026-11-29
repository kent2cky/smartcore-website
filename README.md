# Smartcore Infosys website

The Smartcore Infosys website, built with Next.js (App Router) and TypeScript.

Pages: Home, Services, Academy, About, plus a 404 page, `sitemap.xml` and `robots.txt`.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build

```bash
npm run typecheck
npm run build      # writes a static site to /out
npm run preview    # serves /out locally
```

The site is a static export (`output: "export"` in `next.config.ts`), so the `out/` folder can go on any host.

## Deploy

**Dokploy:** Create an Application → Provider: GitHub, repo `kent2cky/smartcore-website`, branch `main` → Build Type: **Dockerfile** (path `Dockerfile`). In the Domains tab add your domain with container port **80** and HTTPS on. Put `NEXT_PUBLIC_SITE_URL` (and optionally `NEXT_PUBLIC_FORM_ENDPOINT`) under **Build-time arguments**, not runtime environment variables, because they are baked into the site when it's built. Turn on Auto Deploy to redeploy on every push. The image builds the site with Node and serves it with nginx (`nginx.conf`).

**Netlify (recommended for the free plan):** New site → Import from GitHub → pick this repo. `netlify.toml` already sets the build command (`npm run build`) and folder (`out`).

**Vercel:** Import the repo; it detects Next.js automatically. Note Vercel's free Hobby plan is for non-commercial use only.

**Any other host (cPanel etc.):** run `npm run build` and upload the contents of `out/`.

Set these in your host's settings (see `.env.example`). On Dokploy or any Docker build, pass them as build arguments:

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The live address, e.g. `https://smartcoreinfosys.com`. Used for search engines and link previews. |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Optional. A form service URL (e.g. Formspree) so contact forms send to your inbox. Without it, submitting opens the visitor's email app. |

GitHub Actions (`.github/workflows/build.yml`) type-checks and builds every push, so a broken change shows up before it's deployed.

## Where to edit content

| What | File |
| --- | --- |
| Phone, email, opening hours, social links | `data/site.ts` |
| Services and their descriptions | `data/services.ts` |
| Academy courses, lengths, fees, start dates, class days, topics, payment options | `data/courses.ts` |
| Client logos, past projects, reviews | `data/home.ts` |
| Company story and team | `data/about.ts` |
| Colours, fonts, spacing | `app/globals.css` (tokens at the top) |

Images go in `public/` (`public/clients/`, `public/work/`, `public/team/`).

### Sections that switch on when you add content

These are hidden until their data has at least one entry, so nothing half-finished shows on the live site:

- **Trusted by** strip: `clientLogos` in `data/home.ts`
- **Work we've done**: `projects` in `data/home.ts`
- **What clients and students say**: `reviews` in `data/home.ts` (real reviews only, with permission)
- **The team** and the company story: `data/about.ts`
- **Opening hours**: `openingHours` in `data/site.ts`
- **Course start date, class days and topics**: per course in `data/courses.ts` (without them the page asks visitors to call for details)
- **WhatsApp / LinkedIn cards**: add them to `socials` in `data/site.ts`

Courses marked `featured: true` in `data/courses.ts` show on the home page.
