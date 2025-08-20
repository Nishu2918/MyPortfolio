# Replit Development Guide

## Overview

This is a full-stack portfolio website application built with React (frontend) and Express (backend). The application features a modern, responsive design showcasing a developer's portfolio with sections for hero, about, portfolio projects, and contact form functionality. It uses a monorepo structure with shared TypeScript schemas and implements a clean, professional design using shadcn/ui components and Tailwind CSS.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, accessible UI components
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and API data fetching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **UI Components**: Comprehensive set of Radix UI-based components (buttons, forms, dialogs, etc.)

### Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Database ORM**: Drizzle ORM configured for PostgreSQL with Neon Database serverless connection
- **Storage Pattern**: Abstracted storage interface with in-memory implementation (MemStorage) for development
- **API Design**: RESTful endpoints for contact form submissions with proper error handling and validation
- **Development Server**: Vite integration for hot module replacement in development mode

### Database Schema
- **Contacts Table**: Stores contact form submissions with fields for name, email, subject, message, and timestamps
- **Schema Validation**: Drizzle-Zod integration for runtime validation matching database schema
- **Migrations**: Drizzle Kit for database migrations and schema management

### Shared Type System
- **Schema Definitions**: Centralized in `/shared/schema.ts` for type safety across frontend and backend
- **Validation**: Zod schemas for both client-side and server-side validation
- **Type Inference**: TypeScript types automatically inferred from Drizzle schema definitions

### Development Environment
- **Build System**: Vite for frontend bundling, ESBuild for backend compilation
- **Hot Reload**: Vite middleware integration for seamless development experience
- **Error Handling**: Runtime error modal overlay for development debugging
- **Logging**: Custom request logging middleware for API monitoring

## External Dependencies

### Database & Infrastructure
- **Neon Database**: Serverless PostgreSQL database using `@neondatabase/serverless` driver
- **Drizzle ORM**: Modern TypeScript ORM with `drizzle-orm` and `drizzle-kit` for migrations

### UI & Design System
- **shadcn/ui**: Complete component library built on Radix UI primitives
- **Radix UI**: Accessible, unstyled UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide React**: Icon library for consistent iconography

### Development & Build Tools
- **Vite**: Fast build tool with React plugin and runtime error handling
- **TypeScript**: Static type checking across the entire application
- **ESBuild**: Fast JavaScript bundler for production backend builds

### API & Data Management
- **TanStack Query**: Powerful data synchronization for React applications
- **Zod**: TypeScript-first schema validation library
- **React Hook Form**: Performant forms with easy validation

### Deployment & Replit Integration
- **Replit Plugins**: Cartographer for development tools and runtime error modal
- **Environment Configuration**: Supports both development and production environments with proper asset serving