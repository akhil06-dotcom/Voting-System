# SmartVote

A premium demo implementation of an intelligent, secure, and transparent online voting system built with React, Vite, Tailwind CSS, Express, Recharts, QR codes, and Firebase-ready configuration.

## Run locally

```powershell
npm install
npm run dev
```

Open the Vite URL shown in the terminal. In a second terminal, run:

```powershell
npm run server
```

The demo API runs at `http://localhost:3001`.

## Demo routes

- `/` — landing page
- `/login` and `/register` — authentication demo
- `/dashboard` — voter dashboard
- `/candidates` and `/compare` — profiles and comparison
- `/verify` — QR verification
- `/vote` — simulated voting
- `/receipt` — digital receipt
- `/results` — unpublished election results view
- `/admin` — administration
- `/admin/audit` — audit trail

All candidates, voters, election information, statistics, receipts, and activity are fictional demonstration data.

## Firebase setup

Copy `.env.example` to `.env` and add Firebase web-app values. Firebase dependencies are included. Browser variables must use the `VITE_` prefix.

1. Create a Firebase project.
2. Enable Email/Password Authentication.
3. Create a Firestore database.
4. Create a Firebase web app and copy its configuration.
5. Assign administrator permissions only through trusted server custom claims.
6. Never put a Firebase service-account key in frontend code or a public repository.

## Data collections

- `users`
- `elections`
- `candidates`
- `voterEligibility`
- `ballots`
- `receipts`
- `auditLogs`
- `notifications`

Keep identity, eligibility, and ballot choices separate. Enforce duplicate prevention and election deadlines in trusted backend code with atomic transactions. Public and administrative clients must not receive ballot choices.

## Security note

The included demo backend uses memory-backed state and is intended for local demonstration. Production requires Firebase Authentication verification, role custom claims, Firestore rules, server-side secrets, atomic transactions, and append-only audit storage.

## Deployment

Run `npm run build` and deploy `dist` to a static host. Deploy `server/index.js` to a Node-compatible host, configure HTTPS/CORS, and set `VITE_API_URL` to the deployed API URL.
