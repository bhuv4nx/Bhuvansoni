# Overview

This is a full-stack web application built with React and Express that serves as a personal portfolio website for Bhuvan Soni, a finance professional and data analyst. The application showcases skills, education, and provides a contact form for potential opportunities. The project uses a modern tech stack with React on the frontend, Express for the backend API, and PostgreSQL with Drizzle ORM for data persistence.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Build Tool**: Vite for fast development and optimized production builds
- **UI Components**: Shadcn/ui component library with Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **State Management**: TanStack React Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for form handling and validation

## Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API development
- **Language**: TypeScript for type safety across the entire stack
- **Database ORM**: Drizzle ORM for type-safe database operations and schema management
- **Session Management**: Connect-pg-simple for PostgreSQL-based session storage
- **Development**: Hot reloading with Vite middleware integration for seamless development experience

## Data Storage
- **Database**: PostgreSQL as the primary database for user data and application state
- **Connection**: Neon Database serverless PostgreSQL for cloud-hosted database
- **Schema Management**: Drizzle Kit for database migrations and schema evolution
- **In-Memory Fallback**: MemStorage class provides in-memory storage implementation for development/testing

## Authentication & Authorization
- **Session-Based**: Uses Express sessions with PostgreSQL storage for user authentication
- **User Management**: Basic user schema with username/password fields and UUID primary keys
- **Security**: Password hashing and session management for secure user authentication

## Development Tools & Integration
- **Build Process**: ESBuild for server-side code bundling and Vite for client-side bundling
- **Development Server**: Integrated Vite development server with Express for unified development experience
- **Code Quality**: TypeScript strict mode for compile-time error checking
- **Replit Integration**: Custom Replit plugins for development environment optimization

# External Dependencies

## Core Framework Dependencies
- **@tanstack/react-query**: Server state management and data fetching with caching
- **wouter**: Lightweight routing library for React applications
- **drizzle-orm**: Type-safe ORM for database operations and query building
- **@neondatabase/serverless**: Serverless PostgreSQL database driver for cloud deployment

## UI Component Libraries
- **@radix-ui/***: Comprehensive set of accessible, unstyled UI primitives (accordion, dialog, dropdown, etc.)
- **class-variance-authority**: Utility for creating variant-based component APIs
- **clsx**: Utility for conditional className joining
- **tailwindcss**: Utility-first CSS framework for rapid UI development

## Form & Validation
- **react-hook-form**: Performant forms library with minimal re-renders
- **@hookform/resolvers**: Validation resolvers for React Hook Form
- **zod**: TypeScript-first schema validation library
- **drizzle-zod**: Integration between Drizzle ORM and Zod for schema validation

## Development Tools
- **vite**: Next-generation frontend tooling for fast development and builds
- **@vitejs/plugin-react**: Vite plugin for React support with fast refresh
- **esbuild**: Fast JavaScript/TypeScript bundler for server-side code
- **tsx**: TypeScript execution environment for Node.js development

## Utility Libraries
- **date-fns**: Modern JavaScript date utility library for date manipulation
- **nanoid**: URL-safe unique string ID generator
- **cmdk**: Command palette component for search interfaces
- **lucide-react**: Icon library with React components for consistent iconography