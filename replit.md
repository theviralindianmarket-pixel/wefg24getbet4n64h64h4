# Upnise - Learning Journey Platform

## Overview
Upnise is a premium learning journey web application that helps users discover, track, and showcase their learning progress. The platform combines Apple's polish with Duolingo's motivation and Notion's calm clarity.

## Recent Changes (October 2025)
- Initial MVP implementation completed
- Design system configured with electric blue (#1E90FF) primary and gold (#FFD700) accent colors
- All core pages implemented: Landing, Dashboard, Profile, Community, Settings
- Backend API with in-memory storage for all data models
- Full TanStack Query integration for data fetching
- Framer Motion animations and Recharts visualizations throughout
- Dark/Light theme support

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for build tooling
- TailwindCSS + Shadcn UI components
- Wouter for routing
- TanStack Query for data fetching and caching
- Framer Motion for animations
- Recharts for data visualizations
- Zustand for local state management
- Lottie React for celebration animations

### Backend
- Express.js server
- In-memory storage (MemStorage)
- Zod for validation
- Drizzle ORM for schema definitions

## Project Architecture

### Data Models
- **Learners**: User profiles with learning stats, goals, and progress
- **Learning Journeys**: Courses/modules with completion tracking
- **Milestones**: Learning achievements timeline
- **Skills**: Proficiency matrix across categories
- **Achievements**: Badges and accomplishments
- **Projects**: Portfolio showcase items
- **Community Posts**: Social sharing and engagement

### Key Features
1. **Landing Page**: Hero section, feature grid, testimonials, CTA banner
2. **Dashboard**: Progress overview, stats cards, learning journey timeline, recommendations, community highlights
3. **Profile**: Learning resume with skill matrix radar chart, milestone timeline, achievements, projects showcase
4. **Community**: Learner discovery with filters, activity feed, leaderboard
5. **Settings**: Learning goals, pace selection, theme customization, notifications

### Design System
- Primary Color: Electric Blue (#1E90FF / hsl(207 90% 56%))
- Accent Color: Gold (#FFD700 / hsl(45 100% 50%))
- Typography: Inter (primary), Manrope (alternative)
- Border Radius: 1rem (16px) for cards and containers
- Shadows: Subtle elevations using custom shadow variables
- Animations: Framer Motion fade-ins, slide-ups, and stagger effects

### API Routes
All routes are prefixed with `/api`:
- `GET/POST /learners` - Manage learner profiles
- `GET /learners/:learnerId/journeys` - Learning journeys
- `GET /learners/:learnerId/milestones` - Achievement milestones
- `GET /learners/:learnerId/skills` - Skill proficiency
- `GET /learners/:learnerId/achievements` - Badges and achievements
- `GET /learners/:learnerId/projects` - Portfolio projects
- `GET/POST /posts` - Community posts

### Component Structure
- **Pages**: `/client/src/pages/` - Route-level components
- **Components**: `/client/src/components/` - Reusable UI components
- **UI Library**: `/client/src/components/ui/` - Shadcn UI primitives
- **Theme**: Theme provider with dark/light mode support
- **Layout**: Sidebar navigation with app layout wrapper

## User Preferences
- Clean, elegant, motivational interface
- Smooth animations and micro-interactions
- Professional visual design suitable for global audience
- Emphasis on progress tracking and visualization

## Development Guidelines
- Follow schema-first development approach
- Use TanStack Query for all API calls
- Maintain strong TypeScript typing throughout
- Follow Shadcn UI component patterns
- Implement proper loading and error states
- Add data-testid attributes for all interactive elements
- Use Lucide React icons (no emoji)

## Running the Project
- `npm run dev` - Starts both Express backend and Vite frontend
- Frontend: http://localhost:5000
- Backend API: http://localhost:5000/api
- Hot reload enabled for both frontend and backend

## Next Steps (Future Enhancements)
- Real-time learning progress synchronization
- Social features: commenting, liking, following
- PDF export for learning profiles
- Course content integration with videos
- Advanced gamification with point scoring
- Persistent database integration (PostgreSQL)
