# Upnise Design Guidelines

## Design Philosophy
Create a clean, elegant, and motivational interface combining Apple's polish, Duolingo's motivation, and Notion's calm clarity. The UI should feel alive, smooth, and inspiring with every interaction providing micro-feedback.

## Color System
- **Primary**: #1E90FF (electric blue) - main CTAs, active states, highlights
- **Secondary**: #F5F8FC (clean white-gray) - backgrounds, cards
- **Accent**: #FFD700 (gold) - badges, achievements, special highlights
- **Text Primary**: #1E1E1E (deep black) - headings, primary content
- **Text Muted**: #6B7280 (gray) - secondary text, metadata
- **Success**: #22C55E | **Warning**: #EAB308 | **Error**: #EF4444

## Typography
- **Font Families**: Inter, Manrope, or Satoshi
- **Headings**: Semi-bold weight, large sizes, airy line-height (1.6)
- **Body**: Regular weight, soft neutral tone, comfortable reading size
- **Subtext**: Slightly grayish tone for hierarchy

## Visual Language
- **Border Radius**: 16px for all cards, buttons, and containers
- **Shadows**: Subtle depth with `0 4px 12px rgba(0,0,0,0.05)`
- **Spacing**: Use Tailwind units of 4, 6, 8, 12, 16 for consistent rhythm
- **Micro-animations**: Smooth transitions (300ms ease) for hover, focus states
- **Motion**: Framer Motion for page transitions, fade-ins, and card animations

## Layout Components

### Landing Page
**Hero Section**
- Minimal navbar: Logo (Upnise), "Features", "For Learners", "Community", "Join Now" CTA
- Hero headline: "Your Learning Journey, Elevated." with supporting tagline
- Two CTAs: "Start Your Journey" (primary blue), "Explore Profiles" (outline)
- Animated mesh gradient background with dynamic globe illustration showing learning nodes
- Full viewport height with content vertically centered

**Key Features Grid**
- 4-column grid (responsive: 1 col mobile, 2 tablet, 4 desktop)
- Cards featuring: Personalized Pathways, Visual Tracking, Global Showcase, Communities
- Each card: icon (Lucide), bold title, motivating description
- Hover: lift effect (translate -2px) with soft glow shadow

**Testimonial Strip**
- Horizontally scrolling carousel with smooth auto-scroll
- Cards: small circular profile photo, quote, name, country flag
- Infinite scroll effect, subtle fade at edges

**CTA Banner**
- Full-width section with gradient background
- Large headline: "Start building your learning identity today."
- Prominent "Create My Profile" button

### Dashboard Layout
**Left Sidebar** (fixed, 240px width)
- Icons for: Home, My Learning, Insights, Community, Settings
- Active section: blue glow background with icon color shift
- Hover: light background animation, scale icon 1.05x

**Main Content** (scrollable, max-width 1200px)
- **Greeting Header**: "Welcome back, [Name] 👋" with progress subtext
- **Progress Overview**: Circular ring gauge showing completion %, stats cards (hours learned, skills unlocked, streaks), motivational quote
- **Learning Journey Timeline**: Horizontal scrollable cards with course title, completion bar, skill tags, badges - expand vertically on hover
- **Recommendations Grid**: 3-column cards with relevance score, time estimate, "Add to Path" button
- **Community Highlights**: 2-column grid with top learners, shared profiles, avatars, skill tags, flags

### Learning Profile Page
**Profile Header**
- Large circular profile photo (120px), name, tagline below
- Action buttons: "Share Profile" (copy link), "Edit Profile"

**Learning Journey Summary**
- Vertical timeline with milestone cards
- Each card: skill learned, source (course/project), completion date, reflection notes
- Connect with vertical line and circular nodes

**Skill Matrix Visualization**
- Radar chart or grid heatmap showing proficiency levels
- Categories: Technical, Soft Skills, Creative, Analytical
- Interactive: hover shows exact scores

**Achievements Section**
- Grid of badge cards with icons, titles, unlock dates
- Badges: "Consistency Streak", "Skill Mastered", "Community Leader"
- Subtle shine animation on newly earned badges

**Projects Showcase**
- Card grid with project thumbnails, titles, descriptions
- Links to GitHub/Demo with external link icons
- Hover: slight scale and shadow increase

**Testimonials & Endorsements**
- Quote cards with peer/mentor photos, names, relationships

### Community Section
- Filter bar: skills dropdown, location selector, interest tags
- User cards grid: avatar, name, top 3 skills, follow button
- Activity feed: post cards with likes, comments, share options
- Mini leaderboard sidebar: top 10 learners with points/badges

### Settings Panel
- Grouped sections: Learning Goals (multi-select chips), Learning Pace (radio cards), Theme (light/dark/minimal toggle), Notifications (switches)
- "Export Learning Profile" button with PDF/link options

## Animation & Interaction Details
- **Page Transitions**: Fade in with slight upward movement (20px)
- **Card Hovers**: Lift 4px, increase shadow, scale 1.02x
- **Button Interactions**: Scale 0.98x on click, color shift on hover
- **Progress Updates**: Lottie confetti animation on milestone completion
- **Loading States**: Skeleton screens with shimmer effect
- **Form Inputs**: Focus: blue border glow, subtle scale

## Images
**Hero Image**: Dynamic globe illustration with animated learning node connections, serves as background element with gradient overlay to ensure text readability

**Testimonial Photos**: Small circular profile photos (48px) with subtle border

**Profile Photos**: Medium circular avatars (80-120px) throughout community and profile sections

**Project Thumbnails**: 16:9 ratio preview images in showcase cards

## Responsive Breakpoints
- **Mobile**: Single column, stacked navigation, full-width cards
- **Tablet**: 2-column grids, sidebar collapses to bottom nav
- **Desktop**: Full layout with fixed sidebar, multi-column grids