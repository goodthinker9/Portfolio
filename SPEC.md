# Professional Portfolio - Specification Document

## 1. Project Overview

**Project Name:** Portfolio Pro
**Type:** Single Page Application (React)
**Core Functionality:** A modern, visually striking personal portfolio showcasing skills, projects, and professional experience with smooth animations and interactive elements.
**Target Users:** Potential employers, clients, and professional contacts

---

## 2. UI/UX Specification

### Layout Structure

**Page Sections (in order):**
1. Navigation Bar - Fixed top, transparent with blur effect
2. Hero Section - Full viewport height with animated introduction
3. About Section - Personal introduction and photo placeholder
4. Skills Section - Animated skill cards with progress indicators
5. Projects Section - Grid of project cards with hover effects
6. Experience Timeline - Vertical timeline of work experience
7. Contact Section - Contact form and social links
8. Footer - Minimal footer with copyright

**Responsive Breakpoints:**
- Mobile: < 768px (single column)
- Tablet: 768px - 1024px (2 columns)
- Desktop: > 1024px (full layouts)

### Visual Design

**Color Palette:**
- Background Primary: `#0a0a0f` (Deep dark)
- Background Secondary: `#12121a` (Slightly lighter dark)
- Accent Primary: `#00d4aa` (Vibrant teal/mint)
- Accent Secondary: `#7c3aed` (Electric violet)
- Accent Gradient: `linear-gradient(135deg, #00d4aa 0%, #7c3aed 100%)`
- Text Primary: `#f0f0f5` (Off-white)
- Text Secondary: `#8a8a9a` (Muted gray)
- Card Background: `rgba(255, 255, 255, 0.03)`
- Border Color: `rgba(255, 255, 255, 0.08)`

**Typography:**
- Headings: 'Outfit', sans-serif
- Body: 'DM Sans', sans-serif
- Monospace: 'JetBrains Mono', monospace
- Hero Title: 72px (desktop), 40px (mobile)
- Section Titles: 48px (desktop), 32px (mobile)
- Body Text: 18px

### Components

All components will be in separate files:
1. **Navbar.jsx** - Fixed navigation with mobile menu
2. **Hero.jsx** - Animated hero section
3. **About.jsx** - About section with stats
4. **Skills.jsx** - Skills with progress bars
5. **Projects.jsx** - Projects with category filtering
6. **Experience.jsx** - Work timeline
7. **Contact.jsx** - Contact form & social links
8. **Footer.jsx** - Footer component

---

## 3. Acceptance Criteria

1. ✅ Page loads without errors
2. ✅ All 8 sections visible and styled
3. ✅ Navigation works with smooth scroll
4. ✅ Responsive on all breakpoints
5. ✅ Animations play smoothly
6. ✅ Project filtering works
7. ✅ Contact form validates
8. ✅ Component-based architecture

---

## 4. Tech Stack

- React 18+ with Vite
- Framer Motion for animations
- Lucide React for icons
- Google Fonts (Outfit, DM Sans, JetBrains Mono)
