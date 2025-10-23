## Why
The Convex backend functions are not properly connected to the frontend, resulting in data querying issues. Admin options are not showing in user profiles, and various backend functions are not accessible from the frontend. This creates a non-functional application where users cannot access or modify their data properly.

## What Changes
- Fix data querying between frontend and backend
- Ensure proper authentication flow between Clerk and Convex
- Make admin functionality visible in user profiles for authorized users
- Connect missing Convex functions to frontend components
- Fix user role checking and permissions

## Impact
- Affected specs: auth, user management, admin functionality
- Affected code: auth providers, user hooks, admin hooks, user screens
- Improved data flow between frontend and backend