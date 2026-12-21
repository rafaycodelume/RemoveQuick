# Remove Quick

Next.js App Router website with audit request emails delivered through Resend.

## Local development

Install Node.js 20.9 or newer, then run `npm install`.

Copy `.env.example` to `.env.local` and fill in the variables:

- `RESEND_API_KEY` — your Resend API key.
- `AUDIT_EMAIL_FROM` — sender on your verified Resend domain, for example `Remove Quick <requests@yourdomain.com>`.
- `AUDIT_EMAIL_TO` — the inbox that should receive audit requests.

Run `npm run dev` and open http://localhost:3000.

## Vercel

Import the GitHub repository into Vercel. Add the three variables under Project Settings → Environment Variables for the desired environments, then deploy or redeploy. Keep the API key in environment variables and never commit it.

The form sends requests through the Next.js route at `/api/actions`. No database or local file storage is used. Resend must accept the configured sender domain. Email delivery can be checked in the Resend dashboard.

For production builds, run `npm run build` followed by `npm start`.
