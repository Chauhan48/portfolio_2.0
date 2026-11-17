# Retro OS Portfolio — Comprehensive Design Analysis (Revised)

> **Document Type:** Senior Frontend Architect & UI Engineer Design Specification  
> **Source References:**  
> - Desktop Reference: `design-references/stitch-web/stitch_retro_os_portfolio_website/code.html`  
> - Mobile Reference: `design-references/stitch-mobile/stitch_retro_os_portfolio_website(3)/code.html`  
> **Portfolio Owner:** Anshit Chauhan — Software Developer & Backend Systems Engineer  
> **Version:** 2.0 (Post-Review Revision)  
> **Date:** November 2026  

---

## 1. Executive Summary & Design Metaphor

The portfolio website replicates retro computing hardware with physical tactile ergonomics, CRT phosphor screen rendering, and interactive software simulation.

Rather than being a conventional static landing page, both references adopt a **diegetic UI design** (the interface exists as an in-world retro-futuristic terminal device):

1. **Desktop Reference (`stitch-web`)**:
   - **Metaphor**: A standalone **CRT Workstation Terminal (Model VT-2026)** encased in a beveled industrial beige chassis.
   - **Key Features**: Dual 3.5" floppy disk bays with activity LEDs, a classic Macintosh/terminal top menu bar (`SYS//2026`), CRT curved screen scanlines, an OS desktop wallpaper with BIOS spec sheet and file icons, a multi-window manager displaying draggable/closable DOS-like window dossiers, an optional mechanical switch audio synthesizer with mute toggle, and an integrated physical 60% tactile mechanical keyboard dock with 3D keycaps and Caps/Scroll Lock LEDs.
2. **Mobile Reference (`stitch-mobile`)**:
   - **Metaphor**: A **Handheld Cyberdeck / Pocket Terminal (Pocket-VT26)** with an integrated top speaker grille, compact CRT bezel, single 3.5" floppy slot with activity LED, active key indicator, a horizontal scrollable OS tab bar (`[ BIO ]`, `[ ABOUT ]`, `[ EXP ]`, `[ PROJ ]`, `[ STACK ]`, `[ REACH OUT ]`), full-viewport tab views, and an ergonomic 4-row thumb-typing mechanical keyboard dock.

---

## 2. Section-by-Section Breakdown (Aligned with Actual Identity)

### 2.1. Outer Chassis & Hardware Enclosure

| Element | Desktop (`stitch-web`) | Mobile (`stitch-mobile`) |
| :--- | :--- | :--- |
| **Container Class** | `.chassis-case` | `.handheld-shell` |
| **Dimensions** | `max-w-[1040px]`, `w-full`, `rounded-xl` | `max-w-[390px]`, `min-h-[850px]`, `w-full`, `rounded-2xl` |
| **Padding** | `p-4 md:p-6` | `p-3` |
| **Background Color** | `#D8CEB9` (Chassis Beige) | `#D8CEB9` (Chassis Beige) |
| **Outer Border** | `2px solid #8C8068` | `2px solid #8C8068` |
| **3D Bevel Box Shadow** | `inset 2px 2px 0px #F5EFE3, inset -3px -3px 0px #948870, 0 20px 40px rgba(0, 0, 0, 0.6)` | `inset 2px 2px 0px #F5EFE3, inset -2px -2px 0px #948870, 0 10px 25px rgba(0, 0, 0, 0.5)` |
| **Page Backdrop** | `bg-[#1F1E1B]`, `min-h-[1024px]`, `p-4 md:p-8` | `bg-[#1A1916]`, `min-h-[884px]`, `p-2 sm:p-4` |

### 2.2. Hardware Accents, Badges & Audio Controls

| Accent | Desktop | Mobile |
| :--- | :--- | :--- |
| **Top Grille** | None (integrated monitor top) | 3 horizontal pill vents (`w-3 h-1 bg-[#8C8068] rounded-full`) + `STITCH // POCKET-VT26` badge with pulsing phosphor dot |
| **Middle Plate** | Heavy industrial strip (`bg-[#CFC4AE]`, border top/bottom `#B8AC93`). Manufacturer plate: `STITCH MODEL VT-2026 // WORKSTATION` (dark badge with phosphor green square) + `SERIAL NO. 08492-REV.B` | Compact status strip (`bg-[#CFC4AE]`, border `#B8AC93`): `DISK A:` slot + activity LED + `KEY: IDLE` indicator |
| **Floppy Drives** | Dual 3.5" drive bays (`DRIVE A:` System Disk, `DRIVE B:` User Projects), dark recessed housing `#2D2A23`, slot `#000000`, green LED indicator (`#104010` idle, `#33FF33` active) | Single 3.5" bay (`DISK A:`) with slot and activity LED |
| **Sound Toggle** | Audio control switch (`AUDIO: ON / MUTE`) integrated in the hardware status strip | Compact audio mute indicator/button in the top system bar |

### 2.3. CRT Display Screen & Bezel

| Element | Desktop (`crt-monitor-screen`) | Mobile (`crt-screen-mobile`) |
| :--- | :--- | :--- |
| **Bezel Frame** | `.screen-bezel` (`bg-[#38342C]`, `border: 3px solid #28241D`, inner shadows) | `.handheld-bezel` (`bg-[#38342C]`, `border: 2px solid #28241D`, inner shadows) |
| **Screen Height** | Fixed `h-[440px]` (with responsive min-heights) | Fixed `h-[460px]` (with responsive min-heights) |
| **Curvature & Glow** | `radial-gradient(circle at 50% 50%, #1c1810 0%, #0d0c09 85%, #050504 100%)` | `radial-gradient(circle at 50% 50%, #1c1810 0%, #0d0c09 85%, #050504 100%)` |
| **Inner CRT Shadow** | `inset 0 0 40px rgba(0,0,0,0.9), inset 0 0 15px rgba(255,176,0,0.2)` | `inset 0 0 25px rgba(0,0,0,0.95), inset 0 0 10px rgba(255,176,0,0.2)` |
| **Scanlines Overlay** | Pseudo-element `::before` repeating linear gradient, `background-size: 100% 4px`, opacity `0.65` | Pseudo-element `::before` repeating linear gradient, `background-size: 100% 3px`, opacity `0.65` |
| **Text Tint / Glow** | Amber `#FFB000` default text, `.amber-glow` (`text-shadow: 0 0 6px rgba(255, 176, 0, 0.65)`) | Amber `#FFB000` default text, `.amber-glow` |

### 2.4. Operating System Navigation & Initial Experience

- **Unified Initial State**:
  - Both desktop and mobile **default to the hero bio/wallpaper screen on initial load**.
  - On desktop, no window is initially open (`activeWindow = null`), fully revealing the wallpaper spec sheet and desktop shortcut icons. Clicking any nav button or desktop icon opens that specific floating DOS window over the wallpaper.
  - On mobile, the first tab `[ BIO ]` is active by default (`activeTab = 'bio'`), displaying the handheld wallpaper spec sheet with 4 quick jump buttons.
- **Desktop Navigation**:
  - Top Mac/Terminal menu bar: `SYS//2026` (resets to wallpaper), `[ ABOUT ]`, `[ WORK EXPERIENCE ]`, `[ PROJECTS ]`, `[ TECH STACK ]`, `[ REACH OUT / TRANSMIT ]`.
  - Telemetrics: `ONLINE 9600 BAUD` (pulsing green dot), live clock (`HH:MM:SS`).
- **Mobile Navigation**:
  - System Bar: `>SYS | HH:MM`, `9600 BAUD` pulsing green dot.
  - Tab Bar: `[ BIO ]`, `[ ABOUT ]`, `[ EXP ]`, `[ PROJ ]`, `[ STACK ]`, `[ REACH OUT ]`.

### 2.5. Wallpaper Mode & Hero Section (Anshit Chauhan)

- **Identity**:
  - BIOS Status: `ROM BIOS v4.2 // INITIALIZED // ALL SYSTEMS NOMINAL`.
  - Name Header: `ANSHIT CHAUHAN` (`display-lg`, amber glow).
  - Subtitle: `Software Developer & Backend Systems Engineer`.
  - Experience Callout: `~1.5 Years Experience Building Scalable Backends, APIs & Microservices`.
  - Specialty: `Backend Architecture, REST & GraphQL APIs, Node.js/TypeScript, Background Jobs & Database Optimization`.
  - Motto: `"Clean code, resilient backends, zero unnecessary bloat."`
  - Desktop Shortcut Icons:
    - `folder` -> `PROJECTS.DIR`
    - `history_edu` -> `CAREER.LOG`
    - `memory` -> `SYSTEM_RAM`
    - `terminal` -> `COMMS_LINK`

### 2.6. Active Windows / Viewport Views

#### A. Dossier / About Me (`win-about` / `view-about`)
- **Title**: `DOSSIER://ABOUT_ME.TXT`.
- **Content**:
  - Summary: Backend-focused software developer with ~1.5 years experience building resilient APIs and background systems. Focus on simplicity, deterministic tests, and clean architecture.
  - Core Principles: Readable commits, low latency, maintainable data structures.
  - Education & Interests: Structured fields ready for user specifics.
  - Desktop CTA: `> VIEW_WORK_HISTORY >>` (opens Career window).

#### B. Career / Work Experience Log (`win-experience` / `view-experience`)
- **Title**: `CAREER://LOG_RECORD.DAT`.
- **Content**:
  - Structured timeline with amber left border.
  - Populated with user's verified ~1.5 years software engineering background (no invented stats or fictional companies). Placeholders cleanly isolated in `PORTFOLIO_CONTENT.md`.

#### C. Projects Catalogue (`win-projects` / `view-projects`)
- **Title**: `PROJECTS://CATALOGUE.DIR`.
- **Unified Inventory**: All **5 actual projects** supported on both layouts:
  1. **CODEJUDGE** `[FULL STACK / SYSTEM]` — Sandboxed online code execution & testing engine.
  2. **KEYVELOCITY** `[TOOL / WEB APP]` — High-speed typing test & keystroke metrics platform.
  3. **CRYPTO_EXCHANGE_BACKEND** `[BACKEND / FINANCIAL]` — High-throughput order book, authenticated APIs, background settlement jobs.
  4. **DJANGO_TASK_MANAGER_API** `[REST API]` — Role-based task management REST API with task scheduling & database indexing.
  5. **URL_SHORTENER** `[BACKEND / MICROSERVICE]` — High-throughput URL shortening service with Base62 encoding and in-memory caching.
- **Layout**:
  - Desktop: 2-column card grid with custom retro scrollbar.
  - Mobile: Scrollable stacked cards with tags, descriptions, tech stacks, and repository links.

#### D. Tech Stack & System Specs (`win-techstack` / `view-techstack`)
- **Title**: `SYSTEM_SPECS://TECH_STACK.CFG`.
- **Categories**:
  1. **Backend & APIs**: Node.js, TypeScript, Express.js, REST APIs, GraphQL APIs, Background Jobs.
  2. **Databases & Storage**: MongoDB, PostgreSQL, Redis, Query Optimization.
  3. **Frontend & Tools**: React, Next.js, Tailwind CSS, Docker, Linux, Git.

#### E. Comms Link / Reach Out Transmitter (`win-contact` / `view-contact`)
- **Accent Theme**: High-contrast phosphor green (`#33FF33` / `#0E120E`).
- **Features**:
  - Sender Input (`> SENDER_NAME_OR_EMAIL:`).
  - Transmission Payload Textarea (`> TRANSMISSION_PAYLOAD (MESSAGE):`).
  - Real-time Keystroke Indicator (`KEY: [KEY]`).
  - Action buttons: `CLEAR_BUFFER` and `TRANSMIT_SIGNAL >`.
  - **Functional Transmission Integration**: Connects to a Next.js API route / email integration endpoint with client-side feedback and simulated floppy drive LED activity flashes.

---

## 3. Desktop versus Mobile Comparison Matrix

| Aspect | Desktop (`stitch-web`) | Mobile (`stitch-mobile`) | Unified Architectural Strategy |
| :--- | :--- | :--- | :--- |
| **Form Factor** | Desktop Workstation CRT + 60% Keyboard Dock | Handheld Cyberdeck Terminal | Separate container shells rendered based on viewport breakpoint (`< 768px` vs `>= 768px`). |
| **Initial Experience** | Wallpaper spec sheet visible (no window open) | `[ BIO ]` tab active by default | Both show Anshit Chauhan's hero bio spec sheet initially. |
| **Window System** | Floating centered DOS window over wallpaper with `[CLOSE X]` | Single full-screen tab view replacing viewport | Decoupled responsive components: `DesktopWindowManager` vs `MobileTabView`. |
| **Keyboard Dock** | 5-row 60% mechanical layout (61 keys) | 4-row compact thumb matrix (30 keys) | Decoupled responsive components: `KeyboardDesktop60` vs `KeyboardMobile`. |
| **Project Catalogue** | 5 project cards in 2-column scrollable grid | 5 project cards in vertical scrollable stack | Shared project data list from `portfolioData.ts`. |
| **Audio Synthesis** | Web Audio API mechanical switch click | Web Audio API mechanical switch click | Shared `audio.ts` engine with user-controllable sound ON/OFF state. |
| **Floppy Activity LEDs** | Dual bays (Drive A & Drive B) | Single bay (Disk A) | Shared `useDriveActivity` hook triggering visual LED glow. |

---

## 4. Design System & Design Tokens

### 4.1. Color Palette Tokens

```json
{
  "colors": {
    "amber": "#FFB000",
    "amber-dim": "#B37D00",
    "phosphor-green": "#33FF33",
    "phosphor-green-dim": "#104010",
    "chassis-beige": "#D8CEB9",
    "chassis-dark": "#B8AC93",
    "chassis-shadow": "#8C8068",
    "chassis-bevel-light": "#F5EFE3",
    "chassis-bevel-dark": "#948870",
    "key-cream": "#E6DEC8",
    "key-cream-shadow": "#9E937D",
    "key-dark": "#3B3830",
    "key-dark-bg": "#4A453B",
    "key-dark-shadow": "#2B2822",
    "dark-surface": "#12110D",
    "dark-on-surface": "#F7E6C4",
    "dark-on-primary": "#141002",
    "crt-black": "#050504",
    "crt-radial-mid": "#0d0c09",
    "crt-radial-center": "#1c1810",
    "bezel-outer": "#28241D",
    "bezel-bg": "#38342C",
    "dock-chassis": "#C8BD9F",
    "dock-border": "#A89D85",
    "dock-accent": "#B0A58D"
  }
}
```

### 4.2. Typography Tokens

- **Display & Headline**: `Space Grotesk` (weights: 500, 600, 700)
- **Monospace Body**: `Space Mono` (weights: 400, 700, italic 400)
- **Token Scale**:
  - `display-lg`: `38px` / `46px` / `-0.5px` letter spacing / bold
  - `display-lg-mobile`: `28px` / `34px` / `-0.25px` letter spacing / bold
  - `headline-lg`: `24px` / `30px` / semibold
  - `headline-md`: `20px` / `26px` / semibold
  - `body-lg`: `16px` / `24px` / regular
  - `body-md`: `14px` / `20px` / regular
  - `body-sm`: `12px` / `16px` / regular
  - `body-xs`: `10px` / `14px` / regular

### 4.3. 3D Keycap Lighting & Tactile Physics

- **Light Keycap (`.keycap` / `.keycap-m`)**:
  `background: #E6DEC8; color: #2E2B23; border-radius: 4px;`
  `box-shadow: 0 4px 0 #9E937D, 0 5px 3px rgba(0, 0, 0, 0.4), inset 1px 1px 0 rgba(255, 255, 255, 0.8), inset -1px -1px 0 rgba(0, 0, 0, 0.2);`
- **Depressed State (`.key-active` / `:active`)**:
  `transform: translateY(3px); background-color: #FFB000 !important; color: #141002 !important;`
  `box-shadow: 0 1px 0 #9E937D, 0 2px 2px rgba(0, 0, 0, 0.4), inset 0 2px 3px rgba(0, 0, 0, 0.3) !important;`

---

## 5. Component Inventory & Architectural Separation

To prevent styling bleed and layout compromise, components with divergent interaction models are cleanly separated:

```mermaid
graph TD
    Page[page.tsx Orchestrator] --> DataStore[portfolioData.ts Data Store]
    Page --> AudioContext[Audio Engine & Mute Hook]
    Page --> LayoutResolver{Breakpoint Resolver}

    LayoutResolver -->|Desktop >= 768px| DesktopShell[VT-2026 Workstation Shell]
    DesktopShell --> D_Bezel[Workstation CRT Bezel]
    D_Bezel --> D_Menu[Macintosh Top Bar]
    D_Bezel --> D_Screen[CRT Curved Display Screen]
    D_Screen --> D_Wall[Desktop Wallpaper Layer 0]
    D_Screen --> D_WinManager[Desktop Window Manager Modal Overlay]
    DesktopShell --> D_Plate[Manufacturer Plate & Dual Floppy Bays]
    DesktopShell --> D_Kbd[60% Mechanical Keyboard 61 Keys]

    LayoutResolver -->|Mobile < 768px| MobileShell[Pocket-VT26 Handheld Shell]
    MobileShell --> M_Spk[Top Speaker Vents & Model Badge]
    MobileShell --> M_Bezel[Handheld CRT Bezel]
    M_Bezel --> M_Tabs[Horizontal Scrolling Tab Bar]
    M_Bezel --> M_Screen[CRT Display Viewport]
    M_Screen --> M_TabView[Single Tab View Swapper]
    MobileShell --> M_Plate[Compact Disk Bay & Key Indicator]
    MobileShell --> M_Kbd[4-Row Thumb Keyboard 30 Keys]
```

---

## 6. Functional Requirements Plan

1. **Window Management & Navigation**:
   - Desktop: Opening any window centers a floating DOS window; clicking `[CLOSE X]` returns to the wallpaper.
   - Mobile: Tapping any tab switches the viewport smoothly and scrolls to the top.
2. **Dual-Input Keyboard System**:
   - Physical typing captures keystrokes, highlights virtual keycaps for 140ms, plays click sounds, flashes the drive LED, and appends to the transmission buffer.
   - Virtual key clicks perform the exact same physical feedback and buffer operations.
3. **Audio Synthesis with Mute Toggle**:
   - Zero-asset Web Audio API oscillator synthesis.
   - Audio state persisted or toggled via an on-screen mute control.
4. **Animated Hardware Indicators**:
   - Drive LEDs flash green (`#33FF33` with glowing shadow) on navigation, keystrokes, and transmission.
5. **Contact Transmission**:
   - Sender validation, payload validation, clear buffer action, and functional submission integration with feedback banner.

---
*End of Revised Design Analysis Document*
