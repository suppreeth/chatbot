# Cuure Health — AI Chat Widget

A floating AI healthcare assistant widget for the Cuure Health React app. The
frontend never talks to Gemini directly — it calls your own backend, which
holds the Gemini API key as a server-side secret.

```
cuure-health-chat/
├── backend/          Express API — POST /api/chat, calls Gemini securely
│   ├── server.js
│   ├── routes/chat.js
│   ├── services/geminiService.js
│   ├── services/appointmentService.js
│   ├── .env.example
│   └── package.json
└── frontend/         React chat widget (drop-in component)
    ├── src/components/ChatWidget/...
    ├── src/hooks/useChat.js
    ├── src/services/chatApi.js
    └── package.json
```

## 1. Prerequisites

- Node.js 18+
- A Gemini API key: https://aistudio.google.com/app/apikey

## 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env     # then edit .env and paste your real GEMINI_API_KEY
npm run dev               # starts on http://localhost:5000
```

Key environment variables (`backend/.env`):

| Variable | Purpose |
|---|---|
| `GEMINI_API_KEY` | Your Gemini key. Stays server-side, never sent to the browser. |
| `GEMINI_MODEL` | e.g. `gemini-2.0-flash` |
| `CORS_ORIGIN` | Your frontend URL, e.g. `http://localhost:3000` |
| `CUURE_APPOINTMENT_URL` | `https://www.cuure.health/appointment` — where "Book Appointment" links to |
| `CUURE_BOOKING_API_URL` / `CUURE_BOOKING_API_KEY` | Optional — fill these in once Cuure exposes a real booking API, so appointments are booked directly instead of just deep-linking the user |

A ready-to-use demo file is provided at `backend/.env` — just swap in your
real Gemini key.

## 3. Frontend setup

```bash
cd frontend
npm install
echo "REACT_APP_API_BASE_URL=http://localhost:5000" > .env
npm start                 # starts on http://localhost:3000
```

Drop `<ChatWidget />` into your app root (e.g. `App.jsx`) and it renders the
floating button bottom-right on every page.

## 4. How it works

1. User opens the widget and chats or taps a suggestion chip (fever,
   headache, book appointment, etc.).
2. Frontend calls `POST /api/chat` on your backend with the message + history.
3. Backend attaches a system prompt (Cuure Health assistant persona: asks
   follow-up questions, never diagnoses/prescribes, flags emergencies,
   nudges toward booking) and calls Gemini.
4. Backend returns Gemini's reply, plus a `showBookingButton` flag once
   enough info has been gathered.
5. When that flag is true, the UI shows a **Book Appointment** button that
   opens `https://www.cuure.health/appointment` in a new tab (pre-filled
   with the gathered symptom info as query params where possible). If you
   later get real credentials for Cuure's booking API, plug them into
   `CUURE_BOOKING_API_URL` / `CUURE_BOOKING_API_KEY` and update
   `appointmentService.js` to call it directly instead of just deep-linking.

## 5. Security notes

- The Gemini key lives only in `backend/.env` and is read via
  `process.env.GEMINI_API_KEY` — it is never returned in any API response.
- CORS is locked to `CORS_ORIGIN`.
- Basic rate limiting is applied to `/api/chat` to prevent abuse.

## 6. Deploying

- Backend: any Node host (Render, Railway, Fly.io, EC2). Set the env vars
  from `.env.example` in the host's dashboard/secrets manager.
- Frontend: build with `npm run build` and host on Vercel/Netlify/S3, with
  `REACT_APP_API_BASE_URL` pointed at your deployed backend URL.
