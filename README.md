# Sachin Kumar — Developer Portfolio

Separated `frontend/` and `backend/` architecture wired for single-project Vercel deployment via root `vercel.json` and `api/contact.js`.

## Structure

- `frontend/` — React 19, Vite, Tailwind CSS v4, Framer Motion, GSAP ScrollTrigger, Lenis
- `backend/` — Node.js, Express, Nodemailer (Gmail SMTP contact service)
- `api/contact.js` — Vercel Serverless Function bridging `/api/contact` to `backend/src/controllers/contactController.js`

## Local Development

1. **Start Backend (`http://localhost:5000`)**
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   Ensure `backend/.env` contains `GMAIL_USER`, `GMAIL_APP_PASSWORD`, and `CONTACT_RECEIVER_EMAIL`.

2. **Start Frontend (`http://localhost:5173`)**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Vite proxies `/api/*` requests to `http://localhost:5000`.

## Vercel Deployment (Single Project)

- Root `vercel.json` installs dependencies in both `frontend/` and `backend/`, builds `frontend/dist`, and serves `api/contact.js`.
- Add `GMAIL_USER`, `GMAIL_APP_PASSWORD`, and `CONTACT_RECEIVER_EMAIL` under **Vercel Project Settings → Environment Variables**.
