# TibaBook (public patient app): Next.js 14, TypeScript

    cp .env.example .env.local
    npm install
    npm run dev          # http://localhost:3000
    npm run typecheck

Pages: `/` hospital directory, `/h/<slug>` a hospital and its doctors (this is the link and QR code hospitals share),
`/book/<doctorId>` choose a time and fill the patient form, `/booked/<ref>` confirmation.
Patients book as guests, no account needed. Payment arrives in Part 4.
