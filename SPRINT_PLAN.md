# Portfolio Implementation - Sprint Plan
## Sahil Verma | Software Engineer Portfolio

**Project:** Liquid Glass Luxury Portfolio
**Timeline:** 8 weeks (56 days)
**Deployment Target:** March 2026
**Status:** Ready to Start ✅

---

## Sprint Structure

### Sprint Format
Each sprint contains **Epics** → **User Stories** → **Tasks**

- **Epic**: Large feature area (2-4 weeks)
- **User Story**: Specific user-facing feature
- **Task**: Atomic work item (4-8 hours each)

---

## WEEK 1: Foundation & Setup
**Sprint:** Sprint 1
**Deliverable:** Working Next.js app with navigation, footer, design system, and base components

### Epic 1.1: Project Infrastructure & Design System

#### Story 1.1.1: Setup Development Environment
- [ ] Initialize project structure and folder organization
- [ ] Configure TypeScript (strict mode)
- [ ] Set up ESLint and Prettier
- [ ] Create .env.local for environment variables
- [ ] Install and verify all dependencies (already done ✓)

**Tasks:**
- [ ] Create folder structure (src/components, src/lib, src/types, etc.)
- [ ] Configure tsconfig.json for strict type checking
- [ ] Create .gitignore and update .git
- [ ] Set up environment variables template
- [ ] Test build and dev commands

---

#### Story 1.1.2: Design Tokens & Configuration
- [ ] Create Tailwind color palette (Liquid Glass theme)
- [ ] Configure typography system
- [ ] Setup spacing scale (8px base unit)
- [ ] Create CSS custom properties
- [ ] Document design tokens

**Tasks:**
- [ ] Create `src/lib/constants.ts` with color definitions
- [ ] Create `src/lib/theme.ts` with design tokens
- [ ] Configure `tailwind.config.ts` with custom theme
- [ ] Import Google Fonts (Inter, JetBrains Mono)
- [ ] Create `src/styles/tokens.css` for custom properties
- [ ] Create design tokens documentation

**Color Palette:**
```
--bg-primary: #0A0E27
--bg-secondary: #1E0A3C
--bg-tertiary: #161B22
--accent-gold: #FFD700
--accent-blue: #00D9FF
--accent-cyan: #58A6FF
--text-primary: #E6EDF3
--text-secondary: #8B949E
```

---

#### Story 1.1.3: Base UI Component Library
- [ ] Build GlassCard component (reusable)
- [ ] Build Button component with hover effects
- [ ] Build Badge component
- [ ] Build Container/Wrapper components

**Tasks:**
- [ ] Create `src/components/ui/GlassCard.tsx`
  - Glass morphism effect (backdrop-blur, rgba background)
  - Hover lift animation with glow
  - Props: children, className, onClick
- [ ] Create `src/components/ui/Button.tsx`
  - Primary and secondary variants
  - Hover glow effect
  - Loading states
- [ ] Create `src/components/ui/Badge.tsx`
  - Category badges for projects/skills
  - Color variants
- [ ] Create `src/components/ui/Container.tsx`
  - Max-width wrapper with padding
  - Responsive breakpoints
- [ ] Create Storybook stories for each component (optional)

---

#### Story 1.1.4: Layout Components
- [ ] Build Navigation component with glass effect
- [ ] Build Footer component
- [ ] Build Page transition wrapper

**Tasks:**
- [ ] Create `src/components/layout/Navigation.tsx`
  - Logo/branding
  - Nav links (About, Work, Skills, Contact)
  - Disappear/reappear on scroll
  - Mobile menu button
  - Glass effect background
- [ ] Create `src/components/layout/Footer.tsx`
  - Copyright text
  - "Back to top" button with smooth scroll
  - Built with text
- [ ] Create `src/components/layout/PageTransition.tsx`
  - Framer Motion animation wrapper
  - Fade + slide animation
- [ ] Create `src/app/layout.tsx`
  - Navigation
  - Footer
  - Global styles
  - Metadata

---

#### Story 1.1.5: Animation Utilities
- [ ] Create reusable animation variants
- [ ] Create scroll trigger hooks
- [ ] Create animation constants

**Tasks:**
- [ ] Create `src/lib/animations.ts`
  - Fade-in variants
  - Slide-in variants
  - Scale variants
  - Stagger timing
- [ ] Create `src/hooks/useInView.ts`
  - Intersection observer hook for scroll triggers
- [ ] Create `src/lib/animationConfigs.ts`
  - GSAP defaults
  - Framer Motion defaults

---

### Epic 1.2: Development Setup

#### Story 1.2.1: GitHub Repository & Version Control
**Tasks:**
- [ ] Create .gitignore properly
- [ ] Make initial commit with foundation
- [ ] Push to GitHub
- [ ] Set up main branch protection (optional)

---

### Epic 1.3: Testing & Verification

#### Story 1.3.1: Local Environment Testing
**Tasks:**
- [ ] Test `npm run dev` works
- [ ] Test `npm run build` succeeds
- [ ] Test navigation on desktop
- [ ] Test mobile responsiveness
- [ ] Verify no console errors

---

## WEEK 2: Hero & About Sections
**Sprint:** Sprint 2
**Deliverable:** Hero section with animations and About section with stat cards

### Epic 2.1: Hero Section

#### Story 2.1.1: Hero Section Layout & Structure
- [ ] Build hero section shell
- [ ] Implement responsive grid layout
- [ ] Add heading and tagline

**Tasks:**
- [ ] Create `src/components/sections/Hero.tsx`
  - Two-column layout (text left, 3D right)
  - Grid setup for mobile/tablet/desktop
  - Semantic HTML (h1, p tags)
- [ ] Create hero background with gradient
- [ ] Add CTA buttons (View My Work, Get In Touch)

---

#### Story 2.1.2: Kinetic Typography Animation
- [ ] Animate hero title with staggered reveal
- [ ] Add subtitle animation
- [ ] Implement scroll indicator

**Tasks:**
- [ ] Create `src/components/animations/KineticText.tsx`
  - Split text into words/letters
  - Stagger animation on load
  - Fade-in + slide-up effect
- [ ] Animate name "Sahil Verma" with 0.1s stagger
- [ ] Animate "Software Engineer" below with delay
- [ ] Add pulsing scroll indicator at bottom
- [ ] Test animation performance

---

#### Story 2.1.3: Hero CTA Buttons
- [ ] Implement "View My Work" button
- [ ] Implement "Get In Touch" button
- [ ] Add hover glow effects

**Tasks:**
- [ ] Create `src/components/sections/HeroCTA.tsx`
- [ ] Add hover animations (scale + glow)
- [ ] Smooth scroll to projects on click
- [ ] Smooth scroll to contact on click
- [ ] Test on mobile (no hover state required)

---

#### Story 2.1.4: Hero Description Text
- [ ] Add current role/position info
- [ ] Add location and status

**Tasks:**
- [ ] Add text: "Currently: Building enterprise solutions for Ernst & Young"
- [ ] Style with secondary text color
- [ ] Fade in with delay after main heading

---

### Epic 2.2: About Section

#### Story 2.2.1: About Section Layout
- [ ] Build two-column layout (profile photo + content)
- [ ] Add profile photo with glass frame
- [ ] Add bio text

**Tasks:**
- [ ] Create `src/components/sections/About.tsx`
- [ ] Create profile photo component with frame effect
- [ ] Add bio paragraphs
- [ ] Implement responsive grid layout
- [ ] Add tilt effect on profile photo hover

---

#### Story 2.2.2: Stat Cards
- [ ] Create stat card components
- [ ] Implement count-up animations
- [ ] Add proper spacing

**Tasks:**
- [ ] Create `src/components/sections/StatCard.tsx`
  - Icon + number + label
  - Glass effect styling
- [ ] Create stat cards data:
  - 7+ Years
  - 50+ Projects
  - 3 Countries
  - 5+ Teams
- [ ] Implement count-up animation when in viewport
  - Use Framer Motion or GSAP
  - Animate 0 → target value over 1s
- [ ] Add stagger between cards

---

#### Story 2.2.3: About Section Animations
- [ ] Fade-in on scroll trigger
- [ ] Parallax effect on profile photo
- [ ] Count-up animations for stats

**Tasks:**
- [ ] Add scroll trigger for About section
  - Fade in when 20% visible
- [ ] Add parallax effect to profile photo
  - Move up slower than scroll speed
- [ ] Add GSAP scroll trigger for count-ups
- [ ] Test on slow 3G

---

### Epic 2.3: Page Structure

#### Story 2.3.1: Main Page Layout
- [ ] Create main page component
- [ ] Add all sections to page
- [ ] Implement smooth scroll behavior

**Tasks:**
- [ ] Create `src/app/page.tsx`
  - Import all section components
  - Add id anchors for smooth scroll
- [ ] Add `scroll-behavior: smooth` to globals
- [ ] Test navigation links work

---

## WEEK 3: 3D Hero Element
**Sprint:** Sprint 3
**Deliverable:** Interactive 3D glass sphere with cursor tracking and morphing

### Epic 3.1: React Three Fiber Setup

#### Story 3.1.1: Three.js Scene Configuration
- [ ] Setup React Three Fiber canvas
- [ ] Configure camera and lights
- [ ] Create scene background

**Tasks:**
- [ ] Create `src/components/3d/Scene.tsx`
  - Canvas with proper sizing
  - Responsive canvas sizing
  - Dark background
- [ ] Configure PerspectiveCamera
- [ ] Add ambient light
- [ ] Add directional light for shadows

---

#### Story 3.1.2: Glass Material Setup
- [ ] Create custom glass material
- [ ] Implement refraction effects
- [ ] Add light reflection

**Tasks:**
- [ ] Create `src/components/3d/Materials.tsx`
  - MeshTransmissionMaterial config
  - Transmission: 1
  - Thickness: 0.5
  - Roughness: 0.1
  - Chromaticaberration: 0.5
- [ ] Test material appearance

---

### Epic 3.2: Hero Sphere Component

#### Story 3.2.1: Sphere Geometry & Animation
- [ ] Create morphing sphere
- [ ] Implement base rotation
- [ ] Add cursor tracking

**Tasks:**
- [ ] Create `src/components/3d/HeroSphere.tsx`
  - Icosahedron geometry (args={[1, 4]})
  - Continuous slow rotation
  - Mouse tracking (useFrame hook)
- [ ] Implement cursor position tracking
  - Add mousemove listener
  - Map to sphere rotation (x, y)
  - Use lerp for smooth interpolation
- [ ] Test performance (60fps target)

---

#### Story 3.2.2: Inner Glow Effect
- [ ] Add light source inside sphere
- [ ] Create pulsing glow animation
- [ ] Add floating particles around sphere (optional)

**Tasks:**
- [ ] Create `src/components/3d/InnerGlow.tsx`
  - Point light inside sphere
  - Pulsing animation (0.5s cycle)
  - Varies between brightness levels
- [ ] Test glow visibility

---

#### Story 3.2.3: Canvas Container Component
- [ ] Create Hero3D component wrapper
- [ ] Add fallback for low-end devices
- [ ] Implement performance optimization

**Tasks:**
- [ ] Create `src/components/3d/HeroCanvas.tsx`
  - Canvas wrapper with R3F Scene
  - Responsive sizing
  - Device detection for fallback
- [ ] Create fallback (static gradient) for mobile
  - Detect device capabilities
  - Show static gradient on low-end
- [ ] Add loading state
- [ ] Test on mobile devices

---

### Epic 3.3: Integration & Optimization

#### Story 3.3.1: Hero Section Integration
- [ ] Integrate 3D sphere into Hero section
- [ ] Position properly in layout
- [ ] Add shadow/depth effect

**Tasks:**
- [ ] Update Hero component to include HeroCanvas
- [ ] Adjust grid layout for 3D element
- [ ] Add shadow under sphere
- [ ] Test responsive layout

---

#### Story 3.3.2: Performance Optimization
- [ ] Dynamic import of Three.js components
- [ ] Lazy load 3D only when visible
- [ ] Monitor frame rate

**Tasks:**
- [ ] Dynamic import with `next/dynamic`
  - `ssr: false`
  - Add loading component
- [ ] Test build size impact
- [ ] Lighthouse audit
- [ ] Performance profiling

---

## WEEK 4: Experience Timeline
**Sprint:** Sprint 4
**Deliverable:** Interactive timeline with companies and expandable projects

### Epic 4.1: Timeline Structure

#### Story 4.1.1: Timeline Component Foundation
- [ ] Create vertical timeline layout
- [ ] Add company cards
- [ ] Implement line drawing animation

**Tasks:**
- [ ] Create `src/components/sections/Experience.tsx`
  - Vertical flex layout
  - Timeline container with centered line
- [ ] Create `src/components/sections/TimelineCard.tsx`
  - Company logo
  - Position title
  - Date range
  - Location
- [ ] Create timeline line with SVG
  - Animate draw from top to bottom
  - Use GSAP for animation

---

#### Story 4.1.2: Experience Data Structure
- [ ] Create data.ts with experience data
- [ ] Organize by company
- [ ] Include all projects

**Tasks:**
- [ ] Create `src/lib/data.ts`
  - Experience array:
    - Infosys (2021-Present)
    - Webmob (2019-2021)
    - OATI (2016-2018)
  - For each company:
    - logo, title, date, location
    - description, team size
    - projects array

**Experience Data Structure:**
```typescript
interface ExperienceItem {
  id: string
  company: string
  logo: string
  title: string
  dateStart: string
  dateEnd: string
  location: string
  description: string
  projects: Project[]
}

interface Project {
  name: string
  description: string
  role: string
  technologies: string[]
  achievements?: string[]
  link?: string
}
```

---

#### Story 4.1.3: Company Cards & Styling
- [ ] Build company card component
- [ ] Add glass effect
- [ ] Implement hover effects

**Tasks:**
- [ ] Create `src/components/sections/CompanyCard.tsx`
  - Logo on left
  - Content on right
  - Glass background
  - Hover: lift + glow + expand
- [ ] Style with proper spacing
- [ ] Add responsive layout for mobile

---

#### Story 4.1.4: Timeline Animations
- [ ] Timeline line draws from top to bottom
- [ ] Cards fade in on scroll
- [ ] Cards slide from sides alternately

**Tasks:**
- [ ] Implement timeline line draw animation
  - GSAP ScrollTrigger
  - Start: top of timeline
  - End: bottom of timeline
  - strokeDashoffset animation
- [ ] Cards fade in + slide animation
  - Left cards slide from left
  - Right cards slide from right
  - Stagger between cards
  - ScrollTrigger for each card

---

### Epic 4.2: Project Details

#### Story 4.2.1: Project Modal Component
- [ ] Create modal for project details
- [ ] Implement smooth open/close animation
- [ ] Add all content sections

**Tasks:**
- [ ] Create `src/components/ui/Modal.tsx`
  - Overlay (click to close)
  - Smooth fade + scale animation
  - Close button
  - Content area
- [ ] Create `src/components/sections/ProjectModal.tsx`
  - Hero image/video
  - Project name
  - Description (full)
  - Role and responsibilities
  - Tech stack (badges)
  - Key features (bullet list)
  - Challenges and solutions
  - Results/impact
  - Links (if available)

---

#### Story 4.2.2: Project Data Structure
- [ ] Create complete project data
- [ ] Include all 6 projects
- [ ] Add descriptions and links

**Tasks:**
- [ ] Add to data.ts:
  1. EY VIA (Infosys)
     - Auditing platform
     - Role: Specialist Programmer
     - Tech: React, NodeJS, PostgreSQL, Jest
  2. Sustainability Platform (Infosys)
     - The Economist Group project
     - Tech: MERN stack
  3. Instimatch Global (Webmob)
     - Financial trading platform
     - Tech: React, Angular, Node, Jest
  4. Digital Stock Exchange (Webmob)
     - Blockchain e-auction
     - Tech: React, Node, DLT
  5. Financial Trading Platform (Webmob)
     - Trade finance on DLT
     - Tech: React, Node, DLT
  6. Deal Entry Product (OATI)
     - Power domain enterprise app
     - Tech: Angular 2, .NET MVC, SQL Server

---

#### Story 4.2.3: Click to Expand Functionality
- [ ] Company cards show projects on click
- [ ] Project names link to modals
- [ ] Close modal functionality

**Tasks:**
- [ ] Add click handler to company cards
  - Toggle expanded state
  - Show project list
- [ ] Add click handler to projects
  - Open modal with details
  - Populate modal content
- [ ] Close modal on:
  - Close button click
  - Overlay click
  - Escape key

---

### Epic 4.3: Responsiveness & Polish

#### Story 4.3.1: Mobile Responsive Timeline
- [ ] Timeline works on mobile
- [ ] All cards readable on small screens
- [ ] Touch-friendly interactions

**Tasks:**
- [ ] Test timeline on mobile
  - Cards should stack properly
  - Line still visible
  - No horizontal scroll
- [ ] Adjust spacing for mobile
- [ ] Test modal on mobile
  - Full screen on mobile
  - Close button easily reachable

---

## WEEK 5: Projects Showcase & Skills
**Sprint:** Sprint 5
**Deliverable:** Project grid with filters and interactive skills section

### Epic 5.1: Projects Grid

#### Story 5.1.1: Project Grid Layout
- [ ] Create project grid component
- [ ] Responsive columns (1 mobile, 2 tablet, 3+ desktop)
- [ ] Project card design

**Tasks:**
- [ ] Create `src/components/sections/Projects.tsx`
  - Grid layout with Tailwind
  - Responsive: md:grid-cols-2 lg:grid-cols-3
- [ ] Create `src/components/sections/ProjectCard.tsx`
  - Image/mockup at top
  - Project name
  - One-line description
  - Domain badge
  - Tech stack badges
  - "View Details" on hover

---

#### Story 5.1.2: Project Filter System
- [ ] Add filter pills above grid
- [ ] Implement filter logic
- [ ] Animate filter transitions

**Tasks:**
- [ ] Create `src/components/sections/ProjectFilter.tsx`
  - Pills: All, Financial, Audit, Blockchain, Enterprise
  - Highlight active filter
  - Smooth transitions between filters
- [ ] Add filtering logic to Projects component
  - Filter projects by domain
  - Update displayed projects on filter change
- [ ] Animate project cards entering/leaving
  - Fade + scale animation

---

#### Story 5.1.3: Project Details & Metadata
- [ ] Add project metadata to data.ts
- [ ] Categorize all projects
- [ ] Link to project modals

**Tasks:**
- [ ] Update data.ts with project domains:
  - Financial: Instimatch, Digital Stock Exchange, Financial Trading Platform
  - Audit: EY VIA
  - Blockchain: Digital Stock Exchange, Financial Trading Platform
  - Enterprise: EY VIA, Sustainability Platform, Deal Entry Product
- [ ] Add to each project:
  - domain (string or array)
  - image (path to mockup)
  - shortDescription
  - role
  - teamSize
  - duration
  - keyAchievements

---

### Epic 5.2: Skills & Tech Stack

#### Story 5.2.1: Skills Section Layout
- [ ] Create skills section with tabs
- [ ] Build tab component
- [ ] Responsive layout

**Tasks:**
- [ ] Create `src/components/sections/Skills.tsx`
  - Tab navigation: Frontend, Backend, Cloud, Tools
  - Selected tab content area
  - Smooth tab transitions
- [ ] Create `src/components/sections/SkillCard.tsx`
  - Skill icon/logo
  - Skill name
  - Proficiency percentage
  - Years of experience
  - Number of projects

---

#### Story 5.2.2: Skills Data Structure
- [ ] Create skills data organized by category
- [ ] Include proficiency levels
- [ ] Add tech icons

**Tasks:**
- [ ] Add to data.ts:

  **Frontend:**
  - React (90%, 5+ years)
  - Angular (75%, 4+ years)
  - TypeScript (85%, 4+ years)
  - Tailwind CSS (80%, 2+ years)
  - Redux/State Mgmt (80%, 4+ years)

  **Backend:**
  - Node.js (85%, 5+ years)
  - Express.js (85%, 5+ years)
  - REST APIs (90%, 6+ years)
  - GraphQL (70%, 2+ years)
  - .NET MVC (70%, 3+ years)

  **Databases:**
  - MongoDB (80%, 5+ years)
  - PostgreSQL (80%, 3+ years)
  - MS SQL Server (75%, 5+ years)

  **Testing:**
  - Jest (85%, 4+ years)
  - React Testing Library (80%, 3+ years)
  - TDD (75%, 3+ years)

  **Cloud & DevOps:**
  - AWS (70%, Certified)
  - Azure Pipelines (75%, 3+ years)
  - Docker (65%, 2+ years)
  - CI/CD (75%, 3+ years)

  **Blockchain:**
  - R3 Corda (70%, Certified)
  - DLT (65%, 2+ years)

  **Tools:**
  - Git (90%, 7+ years)
  - Jira (85%, 7+ years)
  - VS Code (90%, 7+ years)
  - Contentful CMS (70%, 2+ years)

  **Authentication:**
  - OAuth/JWT (80%, 4+ years)
  - uPort (70%, 2+ years)
  - Futurae MFA (70%, 2+ years)

---

#### Story 5.2.3: Skill Card Animations
- [ ] Progress bars animate when visible
- [ ] Hover effects on cards
- [ ] Tooltip on hover shows related projects

**Tasks:**
- [ ] Add scroll trigger for progress animation
  - Animate 0 → proficiency% on scroll
  - Use GSAP or Framer Motion
  - 1s duration, easeOut
- [ ] Add hover effects:
  - Card lifts + glow
  - Icon scales slightly
  - Show tooltip with details
- [ ] Create tooltip showing:
  - Years of experience
  - Number of projects using this tech
  - List of projects (clickable)

---

#### Story 5.2.4: Tab Switching Animation
- [ ] Smooth transition between tabs
- [ ] Skills fade in/out
- [ ] Stagger animation for cards

**Tasks:**
- [ ] Implement tab switching with Framer Motion
  - AnimatePresence for exit animations
  - Fade + slide animation for cards
  - Stagger children
- [ ] Test tab switching on mobile

---

### Epic 5.3: Responsive & Polish

#### Story 5.3.1: Mobile Responsive Projects & Skills
- [ ] Projects grid works on mobile
- [ ] Skills section readable
- [ ] Touch interactions work

**Tasks:**
- [ ] Test projects grid on mobile (single column)
- [ ] Test filter pills on mobile
- [ ] Test skills tabs on mobile
- [ ] Adjust spacing for mobile

---

## WEEK 6: Certifications & Contact
**Sprint:** Sprint 6
**Deliverable:** Certifications display and working contact form

### Epic 6.1: Certifications

#### Story 6.1.1: Certification Cards
- [ ] Create certification card components
- [ ] Add flip animation on hover
- [ ] Implement glass effect

**Tasks:**
- [ ] Create `src/components/sections/Certifications.tsx`
- [ ] Create `src/components/sections/CertCard.tsx`
  - Front: Logo + name + issuer
  - Back: Details + verification link
  - Hover: Flip animation
  - Glow effect
- [ ] Add certifications data:
  - AWS Certified Cloud Practitioner (CLF-C01)
  - R3 Corda Certified Developer

---

#### Story 6.1.2: Certification Data & Links
- [ ] Add certification details
- [ ] Include verification links
- [ ] Add achievement section

**Tasks:**
- [ ] Create data.ts certifications array:
  ```
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "2023",
    credentialId: "...",
    verifyLink: "...",
    logo: "/logos/aws.png"
  }
  ```
- [ ] Add achievements section:
  - Part of Strategic Technology Group
  - Technical Interview Panel Member
  - Led 5+ engineer teams
  - 50+ successful project deliveries

---

#### Story 6.1.3: Achievement Badges
- [ ] Create achievement display
- [ ] Add icons and animations
- [ ] Fade in on scroll

**Tasks:**
- [ ] Create `src/components/sections/AchievementBadge.tsx`
- [ ] Add icons (Lucide React)
- [ ] Style with glass effect
- [ ] Scroll trigger for fade-in
- [ ] Stagger animation between badges

---

### Epic 6.2: Contact Form

#### Story 6.2.1: Contact Form UI
- [ ] Create contact form component
- [ ] Add glass morphism styling
- [ ] Implement form inputs

**Tasks:**
- [ ] Create `src/components/sections/Contact.tsx`
  - Form section on left
  - Social links on right
- [ ] Create `src/components/ui/FormInput.tsx`
  - Input field with focus glow
  - Label
  - Error message display
- [ ] Create form structure:
  - Name input
  - Email input
  - Message textarea
  - Submit button

---

#### Story 6.2.2: Form Validation
- [ ] Implement React Hook Form
- [ ] Add Zod schema validation
- [ ] Show validation errors

**Tasks:**
- [ ] Create `src/lib/schemas.ts`
  - Zod schema for contact form:
    ```
    name: string.min(2).max(50)
    email: string.email()
    message: string.min(10).max(1000)
    ```
- [ ] Integrate React Hook Form
  - useForm hook
  - useFieldArray if needed
  - Handle validation
  - Show errors under fields

---

#### Story 6.2.3: Form Submission
- [ ] Create API endpoint
- [ ] Send email via service
- [ ] Show success/error states

**Tasks:**
- [ ] Create `src/app/api/contact/route.ts`
  - POST endpoint
  - Receive form data
  - Validate on server
  - Send email
  - Return success/error
- [ ] Integrate Resend or SendGrid
  - Create account if needed
  - Get API key
  - Send email to Sahil
- [ ] Add success animation:
  - Toast notification
  - Confetti animation (optional)
  - Form reset
- [ ] Add error handling:
  - Error toast
  - Retry option
  - User-friendly error messages

---

#### Story 6.2.4: Contact Form Animations
- [ ] Input focus glow effects
- [ ] Button hover animations
- [ ] Success/error animations

**Tasks:**
- [ ] Add Framer Motion to inputs
  - Focus state glow
  - Smooth border color change
  - Scale on focus
- [ ] Button animations:
  - Hover: glow + scale
  - Loading: spinner
  - Success: checkmark animation
- [ ] Success state:
  - Confetti (lottie-react)
  - "Thank you!" message
  - Form clear

---

#### Story 6.2.5: Contact Info & Social Links
- [ ] Add direct contact info
- [ ] Add social media links
- [ ] Style with icons

**Tasks:**
- [ ] Create `src/components/sections/ContactInfo.tsx`
  - Email: sahil@example.com
  - Phone: +44-7436-298163
  - Location: London, UK
  - LinkedIn link
  - GitHub link
- [ ] Add Lucide React icons
- [ ] Hover animations on social links
- [ ] Open in new tab

---

### Epic 6.3: Integration & Testing

#### Story 6.3.1: Contact Section Layout
- [ ] Two-column layout (form + info)
- [ ] Responsive for mobile
- [ ] Section animation on scroll

**Tasks:**
- [ ] Create responsive grid layout
- [ ] Mobile: stack form on top of info
- [ ] Add section fade-in animation
- [ ] Test on all devices

---

## WEEK 7: Polish & Optimization
**Sprint:** Sprint 7
**Deliverable:** Performance-optimized, accessible, production-ready site

### Epic 7.1: Performance Optimization

#### Story 7.1.1: Image Optimization
- [ ] Convert images to WebP
- [ ] Implement responsive images
- [ ] Add blur placeholders

**Tasks:**
- [ ] Audit all images used:
  - Profile photo
  - Project screenshots
  - Company logos
  - Tech icons
  - Certification badges
- [ ] Convert to WebP format
- [ ] Create responsive versions (srcset)
- [ ] Generate blur placeholder hashes
- [ ] Use Next.js Image component
- [ ] Test image loading

---

#### Story 7.1.2: Code Splitting & Dynamic Imports
- [ ] Lazy load heavy components
- [ ] Split GSAP plugins
- [ ] Split Three.js

**Tasks:**
- [ ] Dynamic import Experience component
- [ ] Dynamic import Projects component
- [ ] Dynamic import HeroCanvas (3D)
- [ ] Add loading states for each
- [ ] Test bundle size:
  - Use `@next/bundle-analyzer`
  - Analyze initial vs lazy chunks
  - Target: <150KB initial

---

#### Story 7.1.3: CSS Optimization
- [ ] Purge unused styles
- [ ] Minify CSS
- [ ] Inline critical CSS

**Tasks:**
- [ ] Tailwind purges unused classes
- [ ] Remove unused CSS manually
- [ ] Test build output size
- [ ] Verify all styles load correctly

---

#### Story 7.1.4: JavaScript Optimization
- [ ] Tree shake unused code
- [ ] Remove console logs in production
- [ ] Minify code

**Tasks:**
- [ ] Build with `npm run build`
- [ ] Analyze bundle size
- [ ] Remove dev-only logs
- [ ] Test production build locally

---

#### Story 7.1.5: Fonts Optimization
- [ ] Preload critical fonts
- [ ] Use system fallbacks
- [ ] Font-display: swap

**Tasks:**
- [ ] Configure next/font for Inter
- [ ] Configure next/font for JetBrains Mono
- [ ] Add font-display: swap
- [ ] Test on slow networks

---

### Epic 7.2: SEO & Meta Tags

#### Story 7.2.1: Meta Tags & Structured Data
- [ ] Add title and description
- [ ] Add Open Graph tags
- [ ] Add structured data (JSON-LD)

**Tasks:**
- [ ] Create `src/lib/metadata.ts`
  - Site title: "Sahil Verma | Software Engineer"
  - Description
  - Keywords
  - Author
  - Social image
- [ ] Add to layout.tsx:
  - title
  - description
  - Open Graph tags
  - Twitter card tags
  - Canonical URL
- [ ] Add structured data:
  - Person schema (for hero)
  - Organization schema
  - BreadcrumbList

---

#### Story 7.2.2: Sitemap & Robots
- [ ] Generate sitemap.xml
- [ ] Create robots.txt
- [ ] Add RSS feed (optional)

**Tasks:**
- [ ] Create `public/sitemap.xml`
  - Include all sections
  - Add lastmod dates
- [ ] Create `public/robots.txt`
  - Allow all crawlers
  - Link to sitemap
- [ ] Submit to Google Search Console
- [ ] Submit to Bing Webmaster Tools

---

### Epic 7.3: Accessibility

#### Story 7.3.1: Keyboard Navigation
- [ ] All interactive elements keyboard accessible
- [ ] Focus indicators visible
- [ ] Tab order logical

**Tasks:**
- [ ] Audit all buttons, links, inputs
- [ ] Add focus styles to all interactive elements
- [ ] Test keyboard navigation:
  - Tab through all sections
  - Enter to activate buttons
  - Escape to close modals
- [ ] Check tab order (visual → code)

---

#### Story 7.3.2: Screen Reader Support
- [ ] Add ARIA labels
- [ ] Add semantic HTML
- [ ] Test with screen reader

**Tasks:**
- [ ] Audit HTML for semantic tags
  - Use `<nav>`, `<section>`, `<article>`, etc.
  - Proper heading hierarchy (h1 → h6)
- [ ] Add ARIA labels where needed
  - aria-label for icon buttons
  - aria-describedby for form fields
  - aria-live for dynamic content
- [ ] Add alt text to all images
- [ ] Test with NVDA or JAWS

---

#### Story 7.3.3: Color Contrast & Accessibility
- [ ] Check WCAG AA compliance
- [ ] Fix low contrast issues
- [ ] Add reduced motion support

**Tasks:**
- [ ] Use WebAIM contrast checker:
  - Text colors vs background
  - Target: 4.5:1 for body text, 3:1 for large text
- [ ] Fix any failing colors
- [ ] Add CSS:
  ```css
  @media (prefers-reduced-motion: reduce) {
    * { animation-duration: 0.01ms !important; }
  }
  ```
- [ ] Test with browser accessibility inspector

---

### Epic 7.4: Testing & Quality Assurance

#### Story 7.4.1: Cross-Browser Testing
- [ ] Test on Chrome, Firefox, Safari, Edge
- [ ] Test on mobile browsers
- [ ] Test on different screen sizes

**Tasks:**
- [ ] Chrome (desktop + mobile)
- [ ] Firefox (desktop)
- [ ] Safari (desktop + iOS)
- [ ] Edge (desktop)
- [ ] Samsung Internet (Android)
- [ ] Check for visual regressions
- [ ] Test all interactions

---

#### Story 7.4.2: Responsive Design Testing
- [ ] Test on all breakpoints
- [ ] Test on real devices
- [ ] Portrait and landscape

**Tasks:**
- [ ] iPhone SE (375px)
- [ ] iPhone 12/13/14 (390px)
- [ ] iPhone Pro Max (430px)
- [ ] iPad (768px)
- [ ] Laptop (1440px)
- [ ] Desktop (1920px)
- [ ] Ultrawide (2560px+)

---

#### Story 7.4.3: Performance Audit
- [ ] Lighthouse audit
- [ ] Core Web Vitals check
- [ ] Mobile performance

**Tasks:**
- [ ] Run Lighthouse:
  - Target: 95+ Performance
  - Target: 100 Accessibility
  - Target: 100 Best Practices
  - Target: 100 SEO
- [ ] Check Core Web Vitals:
  - LCP: < 2.5s
  - FID: < 100ms
  - CLS: < 0.1
- [ ] Test on slow 3G network
- [ ] Fix any performance issues

---

#### Story 7.4.4: Functionality Testing
- [ ] All links work
- [ ] All forms work
- [ ] All animations work
- [ ] No console errors

**Tasks:**
- [ ] Test all navigation links
- [ ] Test all external links
- [ ] Test contact form submission
- [ ] Test form validation (empty, invalid email, etc.)
- [ ] Test all button clicks
- [ ] Test modal open/close
- [ ] Test filter functionality
- [ ] Test tab switching
- [ ] Open console → no errors or warnings
- [ ] Test on production build

---

### Epic 7.5: Documentation

#### Story 7.5.1: Code Documentation
- [ ] Add JSDoc comments
- [ ] Document components
- [ ] Create architecture guide

**Tasks:**
- [ ] Add comments to complex logic
- [ ] Document component props
- [ ] Create README.md with:
  - Project overview
  - Tech stack
  - Installation instructions
  - Development setup
  - Deployment instructions
- [ ] Create ARCHITECTURE.md explaining:
  - Folder structure
  - Component hierarchy
  - Data flow
  - Animation patterns

---

## WEEK 8: Deployment & Launch
**Sprint:** Sprint 8
**Deliverable:** Live portfolio website with custom domain

### Epic 8.1: Deployment Setup

#### Story 8.1.1: Vercel Configuration
- [ ] Create Vercel project
- [ ] Configure environment variables
- [ ] Set up automatic deployments

**Tasks:**
- [ ] Connect GitHub repo to Vercel
- [ ] Set environment variables:
  - NEXT_PUBLIC_SITE_URL
  - Email service keys (Resend/SendGrid)
  - Any API keys
- [ ] Configure build settings
- [ ] Enable preview deployments
- [ ] Test deployment from main branch

---

#### Story 8.1.2: Custom Domain Setup
- [ ] Register custom domain (optional)
- [ ] Configure DNS records
- [ ] Set up SSL/TLS

**Tasks:**
- [ ] Register domain (if needed):
  - Option: sahilverma.dev or similar
  - Register via Namecheap, GoDaddy, etc.
- [ ] Configure DNS records:
  - Point to Vercel nameservers
  - Or use Vercel DNS (easier)
- [ ] SSL certificate (automatic via Vercel)
- [ ] Test domain accessibility

---

#### Story 8.1.3: Email Configuration
- [ ] Configure Resend or SendGrid
- [ ] Test email sending
- [ ] Add reply-to address

**Tasks:**
- [ ] Resend setup (recommended):
  - Create account at resend.com
  - Add domain verification
  - Get API key
  - Add to .env.local
  - Test email sending
- [ ] Or SendGrid setup:
  - Create account
  - Generate API key
  - Configure sender
  - Add to .env.local

---

### Epic 8.2: Final QA & Testing

#### Story 8.2.1: Production Environment Testing
- [ ] Test live site functionality
- [ ] Verify all content loads
- [ ] Check performance on production

**Tasks:**
- [ ] Visit live URL
- [ ] Test all sections load
- [ ] Test all links work
- [ ] Test contact form (send test email)
- [ ] Test 3D sphere on production
- [ ] Check Lighthouse on production
- [ ] Monitor first 24 hours

---

#### Story 8.2.2: Analytics Setup
- [ ] Enable Vercel Analytics
- [ ] Set up Google Analytics (optional)
- [ ] Create dashboard

**Tasks:**
- [ ] Enable Vercel Analytics in project settings
- [ ] View real-time page metrics
- [ ] Set up Google Analytics 4 (optional):
  - Create GA4 property
  - Add tracking code
  - Test tracking
- [ ] Create monitoring dashboard

---

### Epic 8.3: Launch & Promotion

#### Story 8.3.1: Launch Checklist
- [ ] Final QA pass
- [ ] Create launch announcement
- [ ] Prepare social media posts

**Tasks:**
- [ ] Complete final QA checklist (see Week 7)
- [ ] Take screenshots of portfolio
- [ ] Write launch post:
  - Describe project
  - Share tech stack
  - Link to portfolio
  - Call to action
- [ ] Create images for social media
  - Twitter image (1200x630)
  - LinkedIn image (1200x627)
  - Open Graph image

---

#### Story 8.3.2: Social Media & Professional Promotion
- [ ] Post on Twitter/X
- [ ] Post on LinkedIn
- [ ] Update resume
- [ ] Share in communities

**Tasks:**
- [ ] Tweet about launch:
  - Link to portfolio
  - Tech stack highlights
  - "Now hiring for" or "Open to opportunities"
- [ ] LinkedIn post:
  - Professional narrative
  - Project highlights
  - Link to portfolio
- [ ] Update resume:
  - Add portfolio URL
  - Add to summary section
- [ ] Share in:
  - Dev.to (write blog post)
  - Twitter dev community
  - Reddit r/webdev
  - Hacker News (Show HN)

---

#### Story 8.3.3: Award Submissions (Optional)
- [ ] Submit to Awwwards
- [ ] Submit to CSS Design Awards
- [ ] Submit to FWA

**Tasks:**
- [ ] Prepare submission info:
  - Site URL
  - Description
  - Screenshots
- [ ] Submit to Awwwards ($195)
- [ ] Submit to CSS Design Awards ($99)
- [ ] Submit to The FWA (free)
- [ ] Track submission status

---

### Epic 8.4: Post-Launch Monitoring

#### Story 8.4.1: Performance Monitoring
- [ ] Monitor Core Web Vitals
- [ ] Track Lighthouse scores
- [ ] Monitor error rates

**Tasks:**
- [ ] Set up monitoring:
  - Check Vercel Analytics daily
  - Monitor 404 errors
  - Monitor API errors
- [ ] Track metrics:
  - Bounce rate
  - Time on site
  - Pages per session
- [ ] Set up alerts for:
  - Build failures
  - High error rates
  - Performance degradation

---

#### Story 8.4.2: Feedback Collection
- [ ] Monitor contact form submissions
- [ ] Collect feedback from peers
- [ ] Track analytics data

**Tasks:**
- [ ] Check contact form submissions:
  - Keep track of leads
  - Respond promptly
- [ ] Ask for feedback:
  - Friends and family
  - Dev community
  - Designers
- [ ] Review analytics:
  - Most visited sections
  - User flow
  - Mobile vs desktop traffic

---

#### Story 8.4.3: Maintenance Plan
- [ ] Weekly monitoring
- [ ] Monthly updates
- [ ] Quarterly reviews

**Tasks:**
- [ ] Weekly:
  - Check for broken links
  - Monitor analytics
  - Check error logs
- [ ] Monthly:
  - Update dependencies
  - Refresh content (if needed)
  - Performance review
- [ ] Quarterly:
  - Full audit
  - Design refresh (if needed)
  - Content updates

---

## Implementation Dependencies Map

```
Week 1: Foundation
├── Infrastructure & Setup
├── Design System & Tokens
├── Base UI Components
├── Layout Components
└── Animation Utilities

Week 2: Hero & About
├── Depends on: Week 1 ✓
├── Hero Section
├── Kinetic Typography
├── About Section
└── Stat Cards

Week 3: 3D Hero Element
├── Depends on: Week 1 ✓
├── React Three Fiber Setup
├── Hero Sphere
└── Performance Optimization

Week 4: Experience Timeline
├── Depends on: Week 1 ✓
├── Timeline Structure
├── Experience Data
└── Project Modals

Week 5: Projects & Skills
├── Depends on: Week 1, 4 ✓
├── Project Grid
├── Skills Section
└── Animations

Week 6: Certifications & Contact
├── Depends on: Week 1 ✓
├── Certifications
├── Contact Form
└── Email Integration

Week 7: Optimization
├── Depends on: All previous ✓
├── Performance
├── SEO
├── Accessibility
└── Testing

Week 8: Deployment
├── Depends on: Week 7 ✓
├── Vercel Setup
├── Custom Domain
└── Launch
```

---

## Success Criteria by Week

### Week 1 ✅
- [ ] Project runs: `npm run dev` works
- [ ] Build succeeds: `npm run build` completes
- [ ] No console errors
- [ ] Navigation and footer visible
- [ ] Responsive on mobile/desktop

### Week 2 ✅
- [ ] Hero section visually complete
- [ ] Kinetic typography animates
- [ ] CTA buttons work
- [ ] About section complete
- [ ] Stat cards count up

### Week 3 ✅
- [ ] 3D sphere renders
- [ ] Cursor tracking works
- [ ] 60fps on desktop
- [ ] Fallback on mobile
- [ ] No performance issues

### Week 4 ✅
- [ ] Timeline line draws
- [ ] Company cards show
- [ ] Project modal works
- [ ] All 6 projects documented
- [ ] Responsive on mobile

### Week 5 ✅
- [ ] Project grid displays
- [ ] Filters work
- [ ] Skills tabs switch
- [ ] Progress bars animate
- [ ] Hover effects work

### Week 6 ✅
- [ ] Certifications display
- [ ] Contact form validates
- [ ] Email sends successfully
- [ ] Success/error states work
- [ ] No form submission bugs

### Week 7 ✅
- [ ] Lighthouse 95+
- [ ] Core Web Vitals green
- [ ] All keyboard navigation works
- [ ] Accessibility score 100
- [ ] All browsers supported

### Week 8 ✅
- [ ] Live on custom domain
- [ ] All features working on production
- [ ] Analytics tracking
- [ ] Email notifications working
- [ ] Social media posts published

---

## Tracking & Progress

Use the following template for weekly stand-ups:

```markdown
## Week X Status Update

### Completed ✅
- [ ] Task 1
- [ ] Task 2

### In Progress 🔄
- [ ] Task 3
- [ ] Task 4

### Blocked 🚫
- [ ] Task 5 - Reason why

### Next Week
- [ ] Task 6
- [ ] Task 7

### Metrics
- Lighthouse: XX/100
- Bundle Size: XXkb
- Performance Issues: X
```

---

**Next Step:** Start with Week 1 Epic 1.1 - Project Infrastructure & Design System

Ready to begin! 🚀
