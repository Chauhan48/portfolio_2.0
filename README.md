# Anshit Chauhan — Portfolio

Personal portfolio site built with Next.js, styled after a retro CRT workstation on desktop/tablet and a handheld cyberdeck terminal on mobile.

## Overview

The app renders two layouts depending on screen width:

- **Desktop / Tablet (`md` and up):** A CRT monitor with a top menu bar, floating DOS-style windows (`About`, `Experience`, `Projects`, `Tech Stack`, `Contact`), a floppy drive activity LED, and an interactive 60% mechanical keyboard.
- **Mobile (`< md`):** A compact handheld shell with a tabbed CRT screen (`BIO`, `ABOUT`, `EXP`, `PROJECTS`, `STACK`, `CONTACT`), speaker grille, drive indicator, and an on-screen keyboard dock.

### Notable Details

- **Interactive Keyboard & Audio:** Typing on a physical keyboard or clicking the on-screen keys depresses the corresponding keycaps, triggers Web Audio API click synthesis (toggleable), flashes the drive LED, and writes directly into the contact message buffer.
- **Contact Form (`POST /api/contact`):** Sends messages via Nodemailer using SMTP credentials configured in `.env.local`.
- **Single Data Source:** All bio, experience, project, and stack entries live in `src/constants/portfolioData.ts`.

## Tech Stack

- Next.js 16 (App Router)
- React 19 & TypeScript
- Tailwind CSS v4
- Lucide React
- Nodemailer

## Folder Structure

```text
.
├── design-references/          # Stitch HTML exports for desktop and mobile layouts
│   ├── stitch-web/
│   └── stitch-mobile/
├── public/                     # Static assets
├── src/
│   ├── app/
│   │   ├── api/contact/
│   │   │   └── route.ts        # POST handler for contact form email dispatch
│   │   ├── globals.css         # Theme variables, CRT effects, and hardware styling
│   │   ├── layout.tsx          # Root layout and Space Grotesk / Space Mono fonts
│   │   └── page.tsx            # Main client state coordinator (windows, tabs, input)
│   ├── components/
│   │   ├── desktop/            # Workstation shell, menu bar, wallpaper, 60% keyboard
│   │   ├── mobile/             # Handheld cyberdeck shell, tab bar, mobile keyboard
│   │   ├── shared/             # Activity LED, audio toggle, CRT status bar, keycap, clock
│   │   └── views/              # Section views (About, Experience, Projects, Stack, Contact)
│   ├── constants/
│   │   ├── keyboardLayouts.ts  # Key definitions for desktop and mobile keyboards
│   │   └── portfolioData.ts    # Portfolio content and bio specs
│   ├── hooks/
│   │   ├── useAudioSynthesizer.ts
│   │   ├── useDriveActivity.ts
│   │   └── useKeyboardCapture.ts
│   ├── lib/
│   │   ├── audio.ts            # Web Audio API mechanical click synthesizer
│   │   ├── mailer.ts           # Nodemailer transport and email helper
│   │   └── utils.ts
│   └── types/
│       └── portfolio.ts        # TypeScript interfaces for portfolio data and navigation
├── .env.example                # Required SMTP environment variables
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Running Locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Set up environment variables if you want the contact form to send emails:

   ```bash
   cp .env.example .env.local
   ```

   Fill in `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `CONTACT_RECIPIENT_EMAIL` in `.env.local`.

3. Start the development server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — run the production server
- `npm run lint` — run ESLint
