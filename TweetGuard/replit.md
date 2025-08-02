# SafeTweet - Social Media Content Moderation Platform

## Overview

SafeTweet is a comprehensive social media content moderation platform that automatically detects and responds to harmful content on Twitter/X. The application uses AI-powered content analysis to identify cyberbullying, hate speech, misinformation, and harassment, then generates appropriate bot responses to counter negative interactions with educational and supportive content.

The platform provides real-time monitoring capabilities, analytics dashboards, and a knowledge base management system for administrators to track content moderation effectiveness and manage automated responses.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack**: React with TypeScript, using Vite as the build tool and Wouter for client-side routing.

**UI Framework**: The application leverages shadcn/ui components built on Radix UI primitives, providing a cohesive design system with Tailwind CSS for styling. The design follows a clean, professional dashboard layout with a sidebar navigation pattern.

**State Management**: Uses TanStack Query (React Query) for server state management, providing caching, background updates, and optimistic updates for API interactions.

**Component Structure**: Organized with a clear separation between pages, reusable UI components, and dashboard-specific components. The layout system includes a main layout wrapper with header and sidebar components.

### Backend Architecture

**Server Framework**: Express.js with TypeScript, providing a RESTful API architecture. The server implements middleware for request logging and error handling.

**Routing Structure**: Centralized route registration system with API endpoints organized by functionality (dashboard stats, bot operations, content management).

**Storage Abstraction**: Implements a storage interface pattern that abstracts database operations, making it easy to switch between different storage backends.

**Service Layer**: Modular service architecture with separate services for:
- OpenAI integration for content analysis and response generation
- Twitter API integration (currently mocked for development)
- Bot automation service for continuous monitoring

### Data Storage Solutions

**Database**: PostgreSQL database with Drizzle ORM for type-safe database operations and migrations.

**Schema Design**: Comprehensive database schema including:
- Users table for authentication
- Tweets table for storing analyzed content with classification metadata
- Bot responses table for tracking automated interventions
- Knowledge base table for managing educational content
- Bot configuration table for system settings
- Analytics table for performance tracking

**Migration Management**: Uses Drizzle Kit for database schema migrations and version control.

### Authentication and Authorization

The application includes user management capabilities with password-based authentication, though the current implementation appears to be prepared for expansion to include session management and role-based access control.

### Content Analysis Engine

**AI Integration**: OpenAI GPT-4o integration for content classification and response generation. The system analyzes content for multiple categories of harmful behavior and generates contextually appropriate responses.

**Classification System**: Multi-category content classification including hate speech, cyberbullying, misinformation, and harassment with severity levels (low, medium, high) and confidence scoring.

**Response Generation**: Automated generation of educational, supportive, and fact-checking responses based on content analysis results.

## External Dependencies

### AI Services
- **OpenAI API**: Core dependency for content analysis and automated response generation using GPT-4o model

### Database Services
- **PostgreSQL**: Primary database system, configured to work with Neon Database serverless
- **Drizzle ORM**: Type-safe database operations and migrations

### Frontend Libraries
- **React**: Core frontend framework with TypeScript
- **Vite**: Build tool and development server
- **TanStack Query**: Server state management and caching
- **Wouter**: Lightweight client-side routing
- **Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first styling framework

### Social Media Integration
- **Twitter API v2**: Planned integration for real-time tweet monitoring (currently mocked)

### Development Tools
- **Replit**: Development environment integration with error overlays and cartographer plugin
- **ESBuild**: Production bundling for server-side code

### UI Component Libraries
- **shadcn/ui**: Comprehensive component library built on Radix UI
- **Lucide React**: Icon library
- **Class Variance Authority**: Component variant management
- **Date-fns**: Date manipulation utilities

The application is designed to be deployed in a serverless environment with environment-based configuration for API keys and database connections.