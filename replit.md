# Bahía Roleplay - Landing Page

## Overview

Bahía Roleplay is a single-page application (SPA) landing page for a roleplay server featuring a cyberpunk/neon aesthetic. The application showcases various in-game products and services including VIP packages, coins, vehicles, mansions, aircraft, mafia memberships, armored vehicles, and extras. It integrates with MercadoPago for payment processing and provides an immersive visual experience with animated rain effects, neon glow styling, and smooth scroll interactions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18 with TypeScript**: Chosen for type safety and modern React features including hooks and concurrent rendering
- **Vite**: Selected as the build tool for fast development server, hot module replacement (HMR), and optimized production builds
- **Wouter**: Lightweight SPA routing library (alternative to React Router) chosen for minimal bundle size while providing client-side navigation

**UI Component Library**
- **Radix UI**: Headless, accessible component primitives for building the UI (accordion, dialog, dropdown, tooltips, etc.)
- **shadcn/ui Pattern**: Uses the shadcn/ui approach where components are copied into the project rather than installed as dependencies, providing full customization control
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens for the neon cyberpunk theme
- **CSS Variables**: Custom properties defined for theming (colors, spacing, radius) enabling consistent design system

**Styling Approach**
- **Neon Cyberpunk Theme**: Custom color palette with cyan (`hsl(180, 100%, 50%)`), magenta (`hsl(300, 100%, 50%)`), and green accent colors
- **Custom Fonts**: Uses Orbitron (monospace) and Rajdhani (sans-serif) for futuristic aesthetic
- **Animation System**: Combination of CSS animations and Intersection Observer API for scroll-triggered animations
- **Responsive Design**: Mobile-first approach with breakpoints for tablet and desktop

**State Management & Data Fetching**
- **TanStack Query (React Query)**: Handles server state management, caching, and data fetching with custom query functions
- **Local Component State**: React hooks (useState, useEffect) for UI state and animations
- **No Global State Library**: Simple application structure doesn't require Redux/Zustand

### Backend Architecture

**Server Framework**
- **Express.js**: Minimal Node.js web server handling API routes and serving the SPA
- **TypeScript**: Full-stack type safety with shared types between client and server
- **Middleware Stack**: JSON parsing with raw body preservation (for webhook verification), request logging, and error handling

**Development vs Production**
- **Development Mode**: Vite dev server integrated as Express middleware for HMR
- **Production Mode**: Static file serving from compiled `dist/public` directory
- **Build Process**: Separate compilation for client (Vite) and server (esbuild)

**Storage Interface**
- **IStorage Pattern**: Abstract storage interface allowing swappable implementations
- **MemStorage**: In-memory storage implementation (current default)
- **Database Ready**: Structure prepared for Drizzle ORM + PostgreSQL migration

### Data Storage Solutions

**Current Implementation**
- **In-Memory Storage**: Simple Map-based storage for user data during development
- **No Persistence**: Data lost on server restart (suitable for demo/development)

**Planned Database Architecture**
- **Drizzle ORM**: Type-safe ORM configured for PostgreSQL with Zod schema validation
- **Neon Database**: Serverless PostgreSQL (indicated by `@neondatabase/serverless` dependency)
- **Schema Definition**: Centralized in `shared/schema.ts` for client-server type sharing
- **Migration Strategy**: Drizzle Kit for schema migrations (`npm run db:push`)

**Database Schema**
- **Users Table**: Basic user authentication structure with username/password
- **Extensible Design**: Schema can be extended for products, orders, transactions, etc.

### External Dependencies

**Payment Processing**
- **MercadoPago Checkout Pro**: Integrated payment gateway for processing purchases in Argentine Pesos (ARS)
- **SDK Version**: MercadoPago v2 SDK loaded via script tag
- **Payment Flow**: 
  - Client-side checkout initialization with public key
  - Preference creation with product details, pricing, and return URLs
  - Webhook endpoint (`/api/mercadopago/webhook`) configured for payment notifications
  - Raw body parsing middleware for webhook signature verification

**UI Component Libraries**
- **Radix UI Suite**: 25+ headless component primitives (@radix-ui/react-*)
- **Lucide React**: Icon library for modern, customizable SVG icons
- **Font Awesome**: Legacy icon support (indicated in index.html)
- **Embla Carousel**: Touch-enabled carousel component
- **cmdk**: Command palette component library
- **Vaul**: Drawer/bottom sheet component (mobile-optimized)

**Utility Libraries**
- **class-variance-authority**: Type-safe variant API for component styling
- **clsx & tailwind-merge**: Conditional className utilities
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation
- **react-day-picker**: Calendar/date picker component
- **input-otp**: One-time password input component

**Form Management**
- **React Hook Form**: Form state management with validation
- **@hookform/resolvers**: Validation schema resolvers
- **Zod**: Runtime type validation and schema definition
- **drizzle-zod**: Automatic Zod schema generation from Drizzle tables

**Development Tools**
- **Replit Plugins**: Vite plugins for error overlay, cartographer, and dev banner
- **TypeScript**: Strict type checking with shared types across client/server
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

**Session Management**
- **connect-pg-simple**: PostgreSQL-based session store (configured but not actively used)
- **Cookie-based Sessions**: Prepared for authentication flow

**API Communication**
- **Fetch API**: Native browser fetch with credential support
- **Custom API Request Wrapper**: Centralized error handling and JSON serialization
- **CORS Implicit**: Same-origin deployment (SPA served from Express)