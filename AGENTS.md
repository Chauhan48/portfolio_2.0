# Personal Portfolio — Project Instructions

## 1. Project Overview

Build a modern, professional, visually impressive and fully responsive personal portfolio website.

The portfolio must work seamlessly across:
- Desktop browsers
- Laptop screens
- Tablets
- Mobile browsers

The website must closely follow the designs generated using Google Stitch.

The Stitch desktop and mobile exports are the primary design references.

## 2. Technology Stack

Use the following technologies:

- Next.js (latest stable version)
- React
- TypeScript
- Tailwind CSS
- Next.js App Router
- Lucide React for icons, if needed

Use Next.js as the primary framework.

Do not use React Native or React Native Web.

Prefer Server Components by default. Use Client Components only when browser APIs, state, event handlers or interactive functionality require them.

## 3. Design References

Two reference directories are available:

- `design-references/stitch-web/`
- `design-references/stitch-mobile/`

Before implementing anything:

1. Inspect both directories recursively.
2. Identify all screens and sections.
3. Inspect available images, icons, fonts and assets.
4. Analyze desktop and mobile layouts.
5. Identify differences between the two designs.
6. Identify reusable components.
7. Extract the design system.

The desktop export is the reference for larger screens.

The mobile export is the reference for smaller screens.

Do not blindly convert generated Stitch HTML into Next.js components.

Use the exported assets where appropriate, but implement the application using clean, maintainable Next.js code.

## 4. Responsive Design

Responsive design is a core requirement.

Requirements:

- Desktop: Closely reproduce the desktop Stitch reference.
- Tablet: Adapt the layout while maintaining visual consistency.
- Mobile: Closely reproduce the mobile Stitch reference.
- No unwanted horizontal scrolling.
- Appropriate typography scaling.
- Responsive spacing and section heights.
- Proper image scaling and positioning.
- Responsive navigation.
- Consistent visual hierarchy across screen sizes.

Do not simply shrink the desktop layout to fit mobile.

Use Tailwind responsive breakpoints and custom CSS media queries when necessary.

## 5. Project Architecture

Use Next.js App Router.

Follow a modular architecture.

Suggested structure:

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
│
├── components/
│   ├── layout/
│   ├── sections/
│   ├── ui/
│   └── shared/
│
├── hooks/
├── lib/
├── constants/
├── types/
└── styles/

public/
├── images/
├── icons/
└── fonts/

design-references/
├── stitch-web/
└── stitch-mobile/
```

Adjust the structure if a better architecture is justified.

Avoid unnecessarily complex abstractions.

## 6. Visual Design Guidelines

Visual accuracy is a high priority.

Preserve the design characteristics from Stitch:

- Color palette
- Background colors
- Typography
- Font sizes and weights
- Line heights
- Spacing
- Border radius
- Shadows
- Gradients
- Borders
- Image dimensions
- Alignment
- Section proportions
- Animations

Create reusable design tokens using CSS variables and Tailwind configuration where appropriate.

Do not invent a new design when a reference already exists.

Do not replace supplied assets with arbitrary stock images or generic illustrations.

## 7. Component Guidelines

- Build reusable React components.
- Keep components focused and reasonably small.
- Use semantic HTML.
- Use TypeScript interfaces and types.
- Avoid unnecessary `any`.
- Follow consistent naming conventions.
- Avoid duplicated styling.
- Keep business logic separate from presentation where appropriate.

## 8. Performance and SEO

- Use Next.js Image for optimized images.
- Use appropriate font loading strategies.
- Add meaningful page metadata.
- Use semantic HTML elements.
- Optimize assets.
- Avoid unnecessary client-side JavaScript.
- Maintain good accessibility.
- Ensure reasonable Lighthouse performance.

## 9. Development Workflow

Follow these phases:

### Phase 1: Design Analysis
Inspect both Stitch exports and document all findings.

### Phase 2: Architecture
Recommend project structure, dependencies and implementation strategy.

### Phase 3: Project Setup
Initialize Next.js, TypeScript and Tailwind CSS.

### Phase 4: Design System
Implement fonts, colors, typography, spacing and reusable UI components.

### Phase 5: Desktop Implementation
Build the desktop layout according to Stitch.

### Phase 6: Mobile Implementation
Implement mobile-specific layouts and responsive behavior.

### Phase 7: Interactions
Implement navigation, animations, hover states, buttons and other interactions.

### Phase 8: Testing
Verify desktop, tablet and mobile layouts.

### Phase 9: Visual Refinement
Compare the running application against the original Stitch references and fix visual discrepancies.

## 10. Working Rules

- Never start implementing the entire application in one go.
- Work in small, manageable phases.
- Explain architectural decisions before making major changes.
- Do not overwrite or delete original Stitch exports.
- Do not introduce unnecessary dependencies.
- Do not change the chosen technology stack.
- Do not create placeholder content when actual content or assets are available.
- Run appropriate checks after implementation.
- Report errors instead of silently ignoring them.

## 11. Definition of Done

The project is complete when:

- The website matches the Stitch desktop design.
- The website matches the Stitch mobile design.
- Tablet responsiveness works correctly.
- Navigation and interactions work.
- Images and fonts load correctly.
- No major console errors exist.
- The production build succeeds.
- The codebase remains clean and maintainable.

Visual fidelity and responsive behavior are the highest priorities.
