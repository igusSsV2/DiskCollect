# Sandro de América Fan Collection Platform

## Overview

This is a full-stack web application dedicated to Sandro de América, the pioneering Argentine rock artist. The platform serves as a comprehensive fan community hub where users can discover, collect, and share their passion for Sandro's music. Users can browse his complete discography, manage personal collections (owned albums and wishlists), connect with other fans through real-time chat, explore biographical content, and view photo galleries. The application features both public content accessible to visitors and authenticated user areas requiring login through Replit's authentication system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side application is built using **React 18** with TypeScript, implementing a single-page application (SPA) architecture. The routing system uses **Wouter** for lightweight client-side navigation between pages including landing, biography, collection management, gallery, community chat, and user profiles. State management is handled through **TanStack Query** (React Query) for server state management, providing caching, synchronization, and background updates. The UI is built with **shadcn/ui** components library on top of **Radix UI** primitives, styled with **TailwindCSS** using a custom theme featuring burgundy and gold colors reflecting Sandro's aesthetic.

### Backend Architecture
The server runs on **Express.js** with TypeScript in an ESM environment. The architecture follows a RESTful API design with WebSocket support for real-time features. Route handlers are centralized in `/server/routes.ts` with middleware for authentication, logging, and error handling. The storage layer is abstracted through an interface pattern in `/server/storage.ts`, providing clean separation between business logic and data access. Session management is implemented using PostgreSQL-backed sessions through `connect-pg-simple`.

### Authentication System
Authentication is handled through **Replit's OpenID Connect (OIDC)** system using `openid-client` and Passport.js. The system supports automatic user provisioning, where users are created in the database upon first login with profile information from Replit. Session persistence is managed through encrypted cookies with PostgreSQL storage, providing secure and scalable authentication across requests.

### Database Design
The database uses **PostgreSQL** with **Drizzle ORM** for type-safe database operations and schema management. The schema includes:
- **Users table**: Stores user profiles with Replit integration
- **Sessions table**: Manages authentication sessions
- **Discs table**: Master catalog of Sandro's albums with approval workflow
- **User-Discs junction table**: Manages user collections (owned/wishlist)
- **Disc Requests table**: Handles user submissions for new albums
- **Messages table**: Stores chat messages for community features

### Real-time Communication
WebSocket integration provides real-time chat functionality for the community features. The WebSocket server runs alongside the HTTP server, handling user connections and message broadcasting between authenticated users.

### Development Environment
The project uses **Vite** as the build tool and development server, configured for optimal React development with hot module replacement. TypeScript configuration supports both client and server code with shared types through a `/shared` directory. The build process uses **esbuild** for server bundling and Vite for client bundling, optimized for production deployment.

## External Dependencies

### Database Services
- **Neon PostgreSQL**: Serverless PostgreSQL database using `@neondatabase/serverless` driver
- **Drizzle ORM**: Type-safe database operations with automatic migration support

### Authentication Services  
- **Replit OIDC**: Primary authentication provider using OpenID Connect protocol
- **Passport.js**: Authentication middleware for Express.js integration

### UI and Styling
- **Radix UI**: Headless component primitives for accessibility and customization
- **TailwindCSS**: Utility-first CSS framework with custom color scheme
- **Lucide React**: Icon library for consistent iconography

### Development Tools
- **Vite**: Build tool and development server with React plugins
- **TypeScript**: Type safety across the entire application stack
- **TanStack Query**: Server state management and caching solution

### File Upload and Storage
The application is configured to handle image uploads for album covers and user profiles, though the specific storage provider can be configured based on deployment requirements.