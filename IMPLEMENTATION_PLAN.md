# Retro OS Portfolio — Implementation Plan (Revised)

> **Document Type:** Senior Frontend Architect & Implementation Blueprint  
> **Source References:**  
> - Desktop Reference: `design-references/stitch-web/stitch_retro_os_portfolio_website/code.html`  
> - Mobile Reference: `design-references/stitch-mobile/stitch_retro_os_portfolio_website(3)/code.html`  
> **Target Framework:** Next.js (App Router), TypeScript, Tailwind CSS  
> **Portfolio Owner:** Anshit Chauhan  
> **Version:** 2.0 (Post-Review Revision)  
> **Date:** November 2026  

---

## 1. Architecture Overview & Core Corrections

This revised plan addresses all feedback from the initial review:

1. **Actual Identity & Content Decoupling**:
   - Replaced fictional persona with **Anshit Chauhan's** software engineering profile (~1.5 years experience, backend-focused, Node.js, TypeScript, Express, React, Next.js, MongoDB, PostgreSQL).
   - Structured the project catalogue to support the 5 actual projects: `CodeJudge`, `KeyVelocity`, `Crypto Exchange Backend`, `Django Task Manager API`, and `URL Shortener`.
   - Content cleanly maintained in `src/constants/portfolioData.ts`, directly derived from [PORTFOLIO_CONTENT.md](file:///home/anshit-chauhan/Desktop/portfolio/PORTFOLIO_CONTENT.md).
2. **Unified Initial Viewport Experience**:
   - Both desktop and mobile **default to the hero bio / wallpaper experience** upon initial load. Desktop shows the full wallpaper spec sheet (`activeWindow = null`); mobile shows the `[ BIO ]` tab view (`activeTab = 'bio'`).
3. **Decoupled Responsive Components**:
   - Rather than forcing one monolithic component to handle divergent desktop and mobile UX patterns, components are cleanly separated where behavior differs significantly:
     - **Window Management**: `DesktopWindowManager` (floating DOS modal overlay with close button) vs `MobileTabView` (full-screen tab swapper).
     - **Keyboard Matrix**: `KeyboardDesktop60` (full 5-row 61 keys) vs `KeyboardMobile` (ergonomic 4-row 30 keys).
     - **Outer Shell**: `DesktopWorkstation` (VT-2026 chassis, dual floppy bays) vs `MobileCyberdeck` (Pocket-VT26 handheld shell, speaker vents).
4. **Enhanced Functional Capabilities**:
   - **Sound Toggle**: An accessible audio mute/unmute control on the hardware plate and top status bar.
   - **Functional Contact Form**: Backed by a Next.js API route (`src/app/api/contact/route.ts`) supporting simulated terminal transmission or live webhook/email dispatch with real-time feedback.
   - **Floppy Activity LEDs**: Animated visual feedback on navigation, typing, and message transmission.

---

## 2. Recommended Directory & Folder Structure

```text
portfolio/
├── AGENTS.md
├── DESIGN_ANALYSIS.md
├── IMPLEMENTATION_PLAN.md
├── PORTFOLIO_CONTENT.md
├── package.json
├── tsconfig.json
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.mjs
│
├── public/
│   ├── favicon.ico
│   └── site.webmanifest
│
├── design-references/
│   ├── stitch-web/
│   └── stitch-mobile/
│
└── src/
    ├── app/
    │   ├── api/
    │   │   └── contact/
    │   │       └── route.ts          # Contact form dispatch API endpoint
    │   ├── layout.tsx                # Space Grotesk & Space Mono font loading, metadata
    │   ├── page.tsx                  # Main client shell orchestrating desktop & mobile layouts
    │   └── globals.css               # Scanline gradients, 3D keycap lighting, retro scrollbars
    │
    ├── components/
    │   ├── desktop/
    │   │   ├── DesktopWorkstation.tsx    # Complete VT-2026 Workstation layout (>= 768px)
    │   │   ├── DesktopMenuBar.tsx        # Classic Macintosh top menu bar with clock & baud
    │   │   ├── DesktopWallpaper.tsx      # ROM BIOS spec sheet & desktop shortcut icons (Layer 0)
    │   │   ├── DesktopWindowManager.tsx  # Floating DOS window overlay with [CLOSE X]
    │   │   ├── DesktopHardwarePlate.tsx  # Manufacturer badge, Drive A & Drive B floppy bays
    │   │   └── KeyboardDesktop60.tsx     # 5-row 60% vintage tactile keyboard (61 keys)
    │   │
    │   ├── mobile/
    │   │   ├── MobileCyberdeck.tsx       # Complete Pocket-VT26 Handheld layout (< 768px)
    │   │   ├── MobileSpeakerGrille.tsx   # Top speaker vents & pulsing model badge
    │   │   ├── MobileTabBar.tsx          # Horizontal scrolling tab pill navigation
    │   │   ├── MobileTabView.tsx         # Full-viewport view swapper (Bio, About, Exp, etc.)
    │   │   ├── MobileHardwarePlate.tsx   # Single Disk A bay & live active key indicator
    │   │   └── KeyboardMobile.tsx        # 4-row compact thumb typing matrix (30 keys)
    │   │
    │   ├── shared/
    │   │   ├── CrtScanlines.tsx          # Reusable scanlines pseudo-layer & curvature shadow
    │   │   ├── CrtStatusBar.tsx          # System telemetrics (RAM: 640KB, CPU: 4.77MHz, Port 80)
    │   │   ├── Keycap.tsx                # 3D tactile keycap button with depression physics
    │   │   ├── ActivityLed.tsx           # Green floppy drive activity LED with pulse/glow
    │   │   ├── AudioToggle.tsx           # Audio ON/MUTE toggle control button
    │   │   └── LiveClock.tsx             # Real-time ticking system clock (HH:MM:SS / HH:MM)
    │   │
    │   └── views/                        # Reusable section content renderers
    │       ├── AboutContent.tsx          # Dossier about me, background, engineering principles
    │       ├── ExperienceContent.tsx     # Career log records and timeline
    │       ├── ProjectsContent.tsx       # 5 project cards (CodeJudge, KeyVelocity, etc.)
    │       ├── TechStackContent.tsx      # System specs backend, databases & tools badges
    │       └── ContactContent.tsx        # Comms link transmitter, sender input, message buffer
    │
    ├── hooks/
    │   ├── useAudioSynthesizer.ts        # Web Audio API mechanical switch click generator + mute state
    │   ├── useKeyboardCapture.ts         # Global physical typing listener & buffer routing
    │   └── useDriveActivity.ts           # Floppy drive LED flash controller
    │
    ├── constants/
    │   ├── portfolioData.ts              # Single source of truth for all resume data
    │   └── keyboardLayouts.ts            # Key mappings for 60% and 4-row layouts
    │
    ├── types/
    │   └── portfolio.ts                  # TypeScript interfaces for data, navigation, and audio
    │
    └── lib/
        ├── audio.ts                      # Pure Web Audio oscillator synthesis functions
        └── utils.ts                      # Tailwind class merge helper (clsx + twMerge)
```

---

## 3. Required Dependencies

Minimal, clean, modern dependencies with zero unnecessary runtime overhead:

```json
{
  "dependencies": {
    "next": "^14.2.18",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.5.4",
    "lucide-react": "^0.460.0"
  },
  "devDependencies": {
    "@types/node": "^20.17.6",
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.15",
    "typescript": "^5.6.3"
  }
}
```

---

## 4. State Management Architecture

```mermaid
graph TD
    subgraph Global Interactive State
        NavState[Active Navigation Window / Tab]
        BufferState[Message Buffer & Sender Input]
        AudioState[Audio Synthesizer & Mute Toggle]
        HardwareState[Floppy Drive LED & Depressed Key Indicator]
    end

    NavState -->|Desktop: null = Wallpaper | DesktopUI[Desktop Workstation]
    NavState -->|Mobile: 'bio' = Hero View | MobileUI[Mobile Cyberdeck]

    Keyboard[Physical Keydown OR Virtual Key Click] --> AudioState
    Keyboard --> HardwareState
    Keyboard --> BufferState
    BufferState --> Transmitter[API Dispatch / Simulated Transmission]
    Transmitter --> HardwareState
```

1. **Navigation State**:
   - `activeView: 'bio' | 'about' | 'experience' | 'projects' | 'techstack' | 'contact' | null`
   - Initial Desktop State: `null` (shows desktop wallpaper with icons).
   - Initial Mobile State: `'bio'` (shows handheld bio view).
2. **Audio State**:
   - `soundEnabled: boolean` (toggled via audio switch, stored in state, defaults to true).
   - `playKeyClick()`: plays synthesized click sound only when `soundEnabled === true`.
3. **Typing Pipeline**:
   - Physical typing or virtual key tapping routes characters into `messageBuffer`.
   - Automatically switches to the `contact` window if typing occurs while on another view.
   - Triggers `depressedKey` for 140ms on the rendered virtual keycap.
   - Pulses `driveAActive` LED for 120ms.

---

## 5. Implementation Phases (Step-by-Step Blueprint)

Following the development rules in `AGENTS.md`:

### Phase 1: Project Setup & Baseline Configuration
- Initialize Next.js with TypeScript and Tailwind CSS.
- Configure `tailwind.config.ts` with custom colors (`amber`, `phosphor-green`, `chassis-beige`, `key-cream`, etc.), custom fonts (`Space Grotesk`, `Space Mono`), and sizing scales.
- Configure `globals.css` with CRT scanlines, 3D keycap lighting shadows, and retro scrollbars.
- Create `src/types/portfolio.ts` and `src/constants/portfolioData.ts` with Anshit Chauhan's verified professional information from [PORTFOLIO_CONTENT.md](file:///home/anshit-chauhan/Desktop/portfolio/PORTFOLIO_CONTENT.md).

### Phase 2: Shared UI Elements & Web Audio Synthesizer
- Implement `src/lib/audio.ts` & `src/hooks/useAudioSynthesizer.ts`:
  - Pure Web Audio oscillator synthesis with randomized frequency jitter and pitch sweep.
  - Sound enable/mute toggle state.
- Implement `Keycap.tsx`:
  - 3D tactile button with Cream, Dark, and Amber variants.
  - Smooth depression physics on `:active` and programmatic `.key-active`.
- Implement `ActivityLed.tsx` and `LiveClock.tsx`:
  - Floppy drive green activity LED with pulse/glow state.
  - Real-time ticking system clock (`HH:MM:SS` desktop, `HH:MM` mobile).

### Phase 3: Section Content Views
- Implement reusable view renderers in `src/components/views/`:
  - `AboutContent.tsx`: Summary, core principles, education, interests.
  - `ExperienceContent.tsx`: Structured timeline for Anshit's ~1.5 years experience.
  - `ProjectsContent.tsx`: 5 project cards (CodeJudge, KeyVelocity, Crypto Exchange Backend, Django Task Manager API, URL Shortener).
  - `TechStackContent.tsx`: Backend, databases, and frontend badge grids.
  - `ContactContent.tsx`: Phosphor green transmitter with inputs, action triggers, and live key badge.

### Phase 4: Desktop Workstation Layout (`>= 768px`)
- Implement `DesktopWorkstation.tsx`:
  - `.chassis-case` outer beige industrial case with 3D bevels.
  - `.screen-bezel` with molded inner CRT bezel.
  - `DesktopMenuBar.tsx`: `SYS//2026`, menu buttons, 9600 BAUD pulse, live clock.
  - `DesktopWallpaper.tsx`: Hero BIOS spec sheet, Anshit Chauhan title, clickable desktop icons.
  - `DesktopWindowManager.tsx`: Floating DOS modal overlay with titlebar and `[CLOSE X]`.
  - `DesktopHardwarePlate.tsx`: Manufacturer plate, audio toggle, dual floppy bays (Drive A & B).
  - `KeyboardDesktop60.tsx`: Full 5-row 60% layout (61 keys) with Caps & Scroll Lock LEDs.

### Phase 5: Mobile Cyberdeck Layout (`< 768px`)
- Implement `MobileCyberdeck.tsx`:
  - `.handheld-shell` compact chassis with 3D bevels.
  - `MobileSpeakerGrille.tsx`: Top speaker vents & pulsing `POCKET-VT26` badge.
  - `MobileTabBar.tsx`: Horizontal scrolling tab pill navigation.
  - `MobileTabView.tsx`: Full-screen tab view renderer with `[ BIO ]` hero wallpaper mode.
  - `MobileHardwarePlate.tsx`: Single Disk A bay, audio toggle, and active key indicator.
  - `KeyboardMobile.tsx`: 4-row compact thumb-typing matrix (30 keys) with `DEL`, `SPACE`, and `SEND`.

### Phase 6: Keyboard Interaction & Hardware Capture
- Implement `src/hooks/useKeyboardCapture.ts`:
  - Capture physical keystrokes, trigger virtual keycap animation, play synthesized sound (if unmuted), pulse drive LED, and append to message buffer.
  - Connect virtual keycap taps on both 60% desktop and 4-row mobile keyboards to the same event pipeline.

### Phase 7: Contact Form & API Transmission
- Implement `src/app/api/contact/route.ts`:
  - Validate sender and message payload.
  - Return JSON success response.
- Wire `ContactContent.tsx` to handle submission:
  - Validate input.
  - Trigger triple-flash floppy drive LED sequence.
  - Display success feedback banner.

### Phase 8: Responsive Refinement & Verification
- Test seamless transitions across screen widths:
  - Mobile: 375px, 390px, 412px.
  - Tablet: 768px, 820px, 1024px.
  - Desktop: 1280px, 1440px, 1920px.
- Confirm zero horizontal scroll, zero layout shifts, and accurate font rendering.
- Run `npm run build` to verify clean production build with no TypeScript or lint warnings.

---

## 6. Testing Strategy

1. **Initial Viewport Verification**:
   - Verify that loading the page on desktop displays the hero wallpaper spec sheet with no windows blocking it.
   - Verify that loading the page on mobile displays the `[ BIO ]` view by default.
2. **Project Catalogue Completeness**:
   - Verify all 5 projects (`CodeJudge`, `KeyVelocity`, `Crypto Exchange Backend`, `Django Task Manager API`, `URL Shortener`) render cleanly on both desktop (grid) and mobile (stacked list).
3. **Dual Keyboard Input & Synchronization**:
   - Verify typing single characters on a hardware keyboard highlights the corresponding keycap, plays the audio click, flashes the floppy LED, and updates the buffer.
   - Verify clicking keys on the virtual keyboard updates the buffer and key indicators identically.
4. **Audio Engine & Mute Control**:
   - Verify audio plays on user interaction without console autoplay warnings.
   - Verify clicking the audio toggle mutes/unmutes key click sounds immediately.
5. **Form Transmission**:
   - Verify validation triggers on empty message.
   - Verify successful submission reveals feedback alert and triggers LED animation.
6. **Cross-Browser & Production Build**:
   - Verify Next.js SSR and client hydration complete with zero hydration mismatch warnings.
   - Verify production build succeeds cleanly (`next build`).

---
*End of Revised Implementation Plan Document*
