# Smartcore Infosys website

The Smartcore Infosys website, built with Next.js (App Router) and TypeScript.

Pages: Home, Services, Academy and About.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build    # writes a static site to /out
```

The site is a static export (`output: "export"` in `next.config.ts`), so the `out/` folder can be uploaded to any host: Vercel, Netlify, GitHub Pages or a regular cPanel host.

## Where to edit content

| What | File |
| --- | --- |
| Phone, email, social links | `data/site.ts` |
| Services and their descriptions | `data/services.ts` |
| Academy courses, lengths and fees | `data/courses.ts` |
| Client logos, past projects, reviews | `data/home.ts` |
| Team members | `app/about/page.tsx` |
| Colours, fonts, spacing | `app/globals.css` (tokens at the top) |

Courses marked `featured: true` in `data/courses.ts` show on the home page.

## Still to fill in

Anything in `[BRACKETS]` is a placeholder:

- Client logos, past projects (with images in `public/work/`) and reviews in `data/home.ts`
- WhatsApp number and LinkedIn page in `data/site.ts`
- Course start dates, class days and topics (`components/CoursePicker.tsx`)
- Payment options (`app/academy/page.tsx`)
- Company story, team, opening hours (`app/about/page.tsx`)
- Whether Cybersecurity includes a security check or audit (`data/services.ts`)

## Contact forms

There's no backend yet. Submitting a form opens the visitor's email app with the message filled in, addressed to the email in `data/site.ts`. To receive submissions directly, replace `handleSubmit` in `components/ContactForm.tsx` with a form service (Formspree, Netlify Forms, or an API route).
