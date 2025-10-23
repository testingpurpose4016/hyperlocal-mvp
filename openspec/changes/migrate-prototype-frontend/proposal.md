## Why
The prototype contains superior UI design, architecture patterns, and business logic separation that significantly improve code maintainability, user experience, and development velocity. The current codebase works with real Convex/Clerk but lacks the refined design patterns and architectural separation present in the prototype. Implementing these improvements will create a more scalable, maintainable, and user-friendly application.

## What Changes
- **UI Components**: Migrate refined UI components from prototype (VerifiedBadge, FloatingLabel inputs, AlertDialog, EmptyState, etc.)
- **Architecture Reorganization**: Implement prototype's separation of concerns with dedicated hooks/, components/, screens/ directories
- **Business Logic Separation**: Adopt prototype's clean business logic abstraction with proper Convex function organization
- **Convex Schema Updates**: Add prototype features requiring schema changes (reviews, banners, enhanced user profiles)
- **Convex Functions**: Migrate and adapt prototype's query/mutation patterns for real Convex backend
- **Component Abstraction**: Implement prototype's pattern of reusable components with clear APIs
- **Hook Abstraction**: Create custom hooks following prototype's data fetching and state management patterns
- **Screen Organization**: Restructure screens with prototype's modular approach
- **Type Safety**: Ensure all migrated code maintains TypeScript strictness
- **BREAKING**: Architecture changes will require updating existing component imports and file organization

## Impact
- Affected specs: ui, auth, directory, admin, user, banners, locations (multiple capabilities enhanced)
- Affected code: src/ directory structure, convex/ functions and schema, component imports throughout app
- Database schema changes: Add reviews, banners tables; enhance user/adminContacts with new fields
- Convex functions: Reorganize and enhance existing functions, add new ones for prototype features
- Migration effort: Comprehensive refactor affecting entire frontend and backend architecture
