# MindScale Design Guidelines

## Design Approach

**Selected Framework**: Design System Approach inspired by Linear, Notion, and enterprise healthcare platforms

**Rationale**: MindScale is a professional psychological assessment tool requiring trust, clarity, and efficiency. The utility-focused nature (data management, form building, results visualization) demands a consistent, accessible design system over purely aesthetic approaches.

**Core Principles**:
- Clinical Precision: Clear hierarchy and unambiguous UI elements
- Cognitive Ease: Minimal mental load for complex workflows
- Professional Trust: Sophisticated, medical-grade appearance
- Multi-role Clarity: Distinct visual cues for different user contexts

---

## Color Palette

### Light Mode
- **Primary Brand**: 212 85% 45% (deep teal - conveys trust, professionalism, psychology)
- **Primary Hover**: 212 85% 38%
- **Background**: 0 0% 100% (pure white)
- **Surface**: 210 20% 98% (subtle warm gray)
- **Border**: 214 15% 91%
- **Text Primary**: 215 25% 15%
- **Text Secondary**: 215 15% 45%
- **Success**: 142 76% 36% (assessment completed)
- **Warning**: 38 92% 50% (pending/expiring)
- **Error**: 0 72% 51% (expired/invalid)

### Dark Mode
- **Primary Brand**: 212 75% 55%
- **Primary Hover**: 212 80% 62%
- **Background**: 222 47% 11%
- **Surface**: 217 33% 17%
- **Border**: 217 19% 27%
- **Text Primary**: 210 20% 98%
- **Text Secondary**: 215 20% 65%
- **Success**: 142 70% 45%
- **Warning**: 38 90% 60%
- **Error**: 0 70% 58%

---

## Typography

**Font Stack**:
- Primary: Inter (Google Fonts) - clean, professional, excellent legibility
- Monospace: JetBrains Mono - for data displays and technical info

**Scale**:
- Headings: 32px (2xl), 24px (xl), 20px (lg), 16px (base) - font-semibold
- Body: 16px (base), 14px (sm) - font-normal
- Captions: 12px (xs) - font-medium, uppercase tracking-wide for labels
- Data/Results: 14px (sm) - font-mono for scores and percentages

---

## Layout System

**Spacing Units**: Consistent use of Tailwind units: 2, 4, 6, 8, 12, 16, 24 (e.g., p-4, gap-6, mt-8)

**Sidebar Navigation**:
- Fixed width: 280px (desktop), full-screen overlay (mobile)
- Sections: User profile (top), Role-based menu, Language selector, Logout (bottom)
- Hover states: Background surface color shift, smooth 150ms transitions
- Active state: Primary color accent bar (left 3px border) + background tint

**Content Area**:
- Max-width: 1400px with mx-auto
- Padding: px-6 md:px-8 lg:px-12
- Page headers: mb-8 with breadcrumb, title (text-2xl font-semibold), actions

**Grid Layouts**:
- Dashboard cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Data tables: Full-width with sticky headers
- Forms: max-w-2xl for optimal readability

---

## Component Library

### Navigation & Structure
- **Sidebar**: Hierarchical menu with collapsible sections, icons from Heroicons, badge counts for notifications
- **Breadcrumbs**: Text-sm with chevron separators, last item text-primary
- **Tabs**: Underline style with primary accent, smooth sliding indicator

### Data Display
- **Cards**: Rounded-xl border shadow-sm, p-6, hover:shadow-md transition
- **Status Badges**: Rounded-full px-3 py-1 text-xs font-medium (success/warning/error colors)
- **Progress Bars**: Height-2 rounded-full, primary fill, percentage text-sm above
- **Charts**: Recharts library with primary color scheme, tooltips, responsive containers
- **Category Indicators**: Low/Medium/High with color-coded backgrounds (red/amber/green at 10% opacity)

### Forms & Input
- **Text Inputs**: Rounded-lg border-2 px-4 py-2.5, focus:ring-2 focus:ring-primary/20, consistent dark mode
- **Dropdowns**: Custom select with chevron icon, option hover states
- **Multi-select**: Tag-based with remove buttons
- **Quiz Builder**: Question cards with numbering, 4 alternative slots with weight selectors (1-4)
- **File Upload**: Drag-drop zone with dashed border, preview area

### Actions & Feedback
- **Primary Buttons**: bg-primary text-white rounded-lg px-6 py-2.5 font-medium hover:bg-primary-hover
- **Secondary Buttons**: border-2 border-primary text-primary hover:bg-primary/5
- **Icon Buttons**: Rounded-lg p-2 hover:bg-surface
- **Modals**: Backdrop blur, centered card max-w-2xl, close icon top-right
- **Toasts**: Top-right corner, auto-dismiss, icon + message

### Specialized Components
- **Assessment Interface**: Full-screen layout, question card centered, navigation arrows, progress header
- **Results Display**: Radar chart for multi-trait, bar chart for individual scores, interpretation cards
- **Employee Table**: Sortable columns, inline actions, bulk selection, export button
- **Language Selector**: Flags + labels, dropdown in sidebar footer

---

## Animations

**Minimal & Purposeful Only**:
- Sidebar toggle: 200ms ease-in-out transform
- Page transitions: 150ms fade-in opacity
- Hover states: 150ms background/color transitions
- NO scroll animations, parallax, or decorative motion

---

## Images

**No Hero Images**: This is a professional dashboard application, not a marketing site. Focus on data visualization and functional interfaces.

**Iconography Only**: Use Heroicons for:
- Sidebar menu items (outline style)
- Action buttons (mini size)
- Status indicators
- Data table headers

**Profile Avatars**: Placeholder circles with initials, 40px diameter in sidebar, 32px in tables

---

## Role-Specific Visual Cues

**Psychologist Dashboard**: Accent color primary teal, trait/quiz creation emphasized, analytics-heavy
**Company Dashboard**: Subtle blue-gray accents (210 15% 50%), employee management focus, bulk actions prominent
**Employee Interface**: Warm accent (warmth in primary hue +5%), simplified navigation, progress-focused, encouraging copy

---

## Accessibility & Responsiveness

- WCAG AA contrast ratios across all color combinations
- Focus rings: 2px offset ring in primary color
- Form labels always visible, never floating placeholders
- Mobile breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch targets minimum 44x44px on mobile
- Sidebar collapses to hamburger menu <1024px