# Career Anchors - Career Guidance Web Application

## Overview

A Hebrew-language career guidance web application based on Edgar Schein's "Career Anchors" theory. The application helps users identify their primary career anchor through a 40-statement questionnaire (5 per anchor), displays results with a radar chart + horizontal bar chart, combined-anchor detection, and 7 AI-generated career insights grouped under 4 category headers.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, bundled using Vite
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style variant)
- **State Management**: TanStack React Query for server state, React useState for local state
- **Charts**: Recharts for radar chart visualization of career anchor results
- **Icons**: Lucide React for consistent iconography
- **RTL Support**: Hebrew language interface with right-to-left text direction

### Application Flow
1. **Home Page** (`/`): Landing page explaining the Career Anchors model with call-to-action to start questionnaire
2. **Questionnaire Page** (`/questionnaire`): 24 randomized statements rated on 1-5 scale, with tie-breaker mechanism for determining primary anchor
3. **Profile Page** (`/profile`): Personal info form (status, goal, education, age range, passions, current role, optional CV upload) — data injected into Gemini prompt for personalized recommendations. CV text extracted client-side via pdfjs-dist (PDF) and mammoth (DOCX).
4. **Results Page** (`/results`): Displays primary anchor, radar chart of all 8 anchors, and 7 AI-generated career insights (most important role factor, contract negotiation points, promotion type, org size, centralization level, work culture, red flags) powered by Gemini

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **Schema Location**: `shared/schema.ts` for shared types between client and server
- **API Pattern**: RESTful endpoints prefixed with `/api`
- **Session Storage**: In-memory storage with `MemStorage` class (can be extended to PostgreSQL)

### Build System
- **Development**: Vite dev server with HMR, proxied through Express
- **Production**: Vite builds static assets to `dist/public`, esbuild bundles server to `dist/index.cjs`
- **Database Migrations**: Drizzle Kit with `db:push` command

### Project Structure
```
client/           # React frontend application
  src/
    components/ui/  # shadcn/ui components
    pages/          # Route components (Home, Questionnaire, Results)
    lib/            # Utilities and career anchors data
    hooks/          # Custom React hooks
server/           # Express backend
  index.ts        # Server entry point
  routes.ts       # API route definitions
  storage.ts      # Data storage interface
shared/           # Shared code between client and server
  schema.ts       # Drizzle database schema and Zod types
```

## External Dependencies

### Database
- **PostgreSQL**: Primary database (configured via `DATABASE_URL` environment variable)
- **Drizzle ORM**: Type-safe database queries with Zod schema validation

### UI Component Library
- **shadcn/ui**: Radix UI primitives with Tailwind CSS styling
- **Radix UI**: Accessible component primitives (dialogs, tooltips, forms, etc.)

### Data Sources
- **O*NET OnLine**: Career data taxonomy for matching anchors to occupations (linked externally to https://www.onetonline.org/)

### AI Integration
- **Gemini AI** (via Replit AI Integrations): Powers two features using `gemini-2.5-flash`:
  1. **Anchor Insights** (`POST /api/anchor-insights`): Returns 7 structured insights based on primary anchor — mostImportant, negotiation, promotionType, orgType, centralization, workCulture, redFlag. Cached in localStorage (`careerInsightsCache`).
  2. **AI Chat** (`POST /api/chat`): Multi-turn Hebrew chat on the Results page — users click "שוחח עם AI" on the radar chart card to ask questions about their anchor profile. Full profile context (all 8 anchor scores, primary/secondary anchors) is injected into every session.
- Uses env vars `AI_INTEGRATIONS_GEMINI_BASE_URL` and `AI_INTEGRATIONS_GEMINI_API_KEY` (auto-managed by Replit, no external key required).

### Development Tools
- **Replit Plugins**: Vite plugins for development banner, cartographer, and runtime error overlay (development only)

### Legal Attribution Required
- Edgar Schein's Career Anchors model attribution in footer
- O*NET OnLine attribution (U.S. Department of Labor) under CC BY 4.0 license