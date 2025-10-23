# Project Context

## Purpose
AmarApp is a community directory platform that connects local service providers with community members. The platform allows users to discover local services, professionals, and community resources, with features for user profiles, service listings, location-based search, and administrative management. The app emphasizes community building and local resource discovery with integrated authentication and role-based access controls.

## Tech Stack
- TypeScript: Primary programming language for type-safe development
- React 19: Frontend component framework
- Vite: Build tool and development server
- Convex: Full-stack framework providing database and server functions
- Clerk: Authentication and user management
- Tailwind CSS: Styling and component design system
- React Router DOM: Client-side routing
- Framer Motion: Animation and UI interactions
- Lucide React: Icon library
- Node.js: Runtime environment

## Project Conventions

### Code Style
- Use TypeScript for all new code with strict type checking
- Follow React 19 patterns and best practices
- Use functional components with hooks
- Implement consistent naming conventions: PascalCase for components, camelCase for functions/variables
- Use 2-space indentation
- Format code with Prettier (configuration in .prettierrc)
- Use ESLint for linting with TypeScript-specific rules
- Prefer arrow functions for component definitions and callbacks
- Use descriptive variable and function names
- Implement consistent import ordering (external libraries first, then internal modules)

### Architecture Patterns
- Modular architecture organized by feature domains (admin, directory, user, auth)
- Convex backend with database tables and server functions
- Component-based UI architecture with shared components
- Hook-based logic separation for data fetching and business logic
- Role-based access control with Clerk integration
- Location-based hierarchical data organization
- Feature flag system for progressive rollouts
- Separation of concerns between UI components and business logic
- Client-side routing with React Router DOM for navigation between directory screens
- Consistent URL structure with /directory prefix for all directory-related routes
- Proper navigation linking between category grids, service lists, and provider detail screens

### Testing Strategy
- Unit tests for utility functions and hooks
- Component tests for UI elements using React Testing Library
- Integration tests for Convex functions
- End-to-end tests for critical user flows
- Type checking as part of the development workflow

### Git Workflow
- Feature branch workflow (feature/branch-name)
- Conventional commits for semantic versioning
- Pull requests with code review for all changes
- Branch names should reflect feature or fix (e.g., feature/user-profile, fix/login-bug)

## Domain Context
The application serves as a community directory where users can discover local services and professionals. Key domain concepts include:
- Users with roles (admin, community member, service provider)
- Hierarchical location system (country, state, city, area)
- Service categories with icons and colors
- Provider profiles with ratings and reviews
- Feature flags for controlling functionality rollout
- Administrative controls for managing content and users
- Directory navigation patterns with category browsing and provider detail views

## Important Constraints
- Integration with Clerk for authentication requires proper JWT configuration
- Convex backend has specific deployment and environment variable requirements
- Mobile-first responsive design requirements
- Data privacy and security compliance for user information
- Performance optimization for database queries and client-side rendering
- Offline capability considerations with service worker implementation

## External Dependencies
- Convex backend service for database and server functions
- Clerk authentication service for user management
- External image hosting for profile pictures and banners
- Third-party APIs for location data (if implemented)
- Browser storage APIs for local data persistence
