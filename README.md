# Salman Rahman Sohoz – Portfolio

Next.js (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide · Recharts (installed, not yet used)

## Run locally
```bash
npm install
cp .env.example .env.local   # fill in contact form values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```

## Edit content
Everything lives in `data/site.ts`: contact details, education, employment, certifications, skills, projects (copy an entry to add one), achievements, timeline. Empty strings and "TODO" values show as placeholders.
- Profile photo: put file in `public/images/`, set `site.photo`.
- CV: put the PDF at `public/cv/Salman-Rahman-Sohoz-CV.pdf` (the Download CV button points there).
- Certificate images: add to `public/images/`, set `image`, `id`, `date`, `url` per certificate.

## Contact form
`app/api/contact/route.ts` sends mail through Resend from the server. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (verified sender/domain) in `.env.local` and in Vercel. Includes validation, a honeypot field and basic rate limiting.

## GitHub
```bash
git init && git add . && git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

## Deploy on Vercel
1. vercel.com → Add New → Project → import the repo (framework auto-detected as Next.js).
2. Add the environment variables from `.env.example` (set `NEXT_PUBLIC_SITE_URL` to your live URL).
3. Deploy. Later pushes to `main` redeploy automatically.
