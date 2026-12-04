# Sabbir Hossain – Portfolio (Next.js + Redis + Nodemailer)

Contact form flow: `POST /api/contact` → Redis rate limit → Zod validation → job in Redis queue (BullMQ) → **worker** sends you an email via Nodemailer (reply-to = visitor's email).

## Setup
```bash
npm install
cp .env.example .env         # set OWNER_EMAIL, SMTP_*
docker compose up -d redis
npm run dev                  # terminal 1 -> http://localhost:3000
npm run worker               # terminal 2 -> delivers queued emails
```

## Notes
- Gmail SMTP needs an App Password (2-step verification on).
- Replace the LinkedIn link in `src/components/Hero.tsx`.
- Deploy: site on Vercel, worker on Railway/Render/VPS, Redis on Upstash/Redis Cloud (use a TCP `rediss://` URL).
