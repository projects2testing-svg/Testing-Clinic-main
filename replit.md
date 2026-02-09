# Floss & Gloss Dental Website

## Overview

A modern dental practice website built with React and Express. The application features a marketing-focused frontend with service pages, contact forms, and professional dental practice branding. Users can submit inquiries through a contact form that stores data in a PostgreSQL database.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style)
- **State Management**: TanStack React Query for server state
- **Forms**: React Hook Form with Zod validation
- **Animations**: Framer Motion for page transitions and UI animations
- **Build Tool**: Vite with path aliases (`@/` for client/src, `@shared/` for shared)

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript with ES modules
- **API Style**: REST endpoints defined in shared route contracts
- **Validation**: Zod schemas shared between client and server

### Data Storage
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM with drizzle-zod for schema-to-validation integration
- **Schema Location**: `shared/schema.ts` contains all table definitions
- **Migrations**: Drizzle Kit with `db:push` command

### Project Structure
```
client/           # React frontend
  src/
    components/   # UI components (shadcn/ui based)
    pages/        # Route pages (Home, Services, About, Contact)
    hooks/        # Custom React hooks
    lib/          # Utilities and query client
server/           # Express backend
  index.ts        # Server entry point
  routes.ts       # API route handlers
  storage.ts      # Database operations
  db.ts           # Database connection
shared/           # Shared between client and server
  schema.ts       # Drizzle table definitions
  routes.ts       # API route contracts with Zod schemas
```

### Key Design Decisions
1. **Shared Schema Pattern**: Database schemas in `shared/schema.ts` are used to generate both TypeScript types and Zod validation schemas, ensuring type safety across the stack
2. **Route Contracts**: API routes are defined in `shared/routes.ts` with method, path, input schema, and response schemas, enabling type-safe API calls
3. **Component Library**: Uses shadcn/ui components which are copied into the project (not installed as dependency), allowing full customization
4. **CSS Variables**: Theming via CSS custom properties in `client/src/index.css` with light mode support

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **connect-pg-simple**: PostgreSQL session store (available but not currently used)

### UI/Styling
- **Google Fonts**: DM Sans, Fira Code, Geist Mono, Architects Daughter loaded via CDN
- **Lucide React**: Icon library used throughout the application

### Development
- **Replit Plugins**: Uses `@replit/vite-plugin-runtime-error-modal`, `@replit/vite-plugin-cartographer`, and `@replit/vite-plugin-dev-banner` for enhanced Replit development experience

### Build
- **esbuild**: Server bundling with selective dependency bundling for faster cold starts
- **Vite**: Frontend bundling with output to `dist/public`