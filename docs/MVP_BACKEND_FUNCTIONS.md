# MVP Backend Functions Guide

This document outlines which backend functions are essential for your MVP and which can be removed to simplify development.

## Essential Functions for MVP

### Users Module
- `getCurrentUser` - Get current user profile
- `upsertUser` - Create or update user
- `updateProfile` - Update user profile
- `getById` - Get user by ID
- `getProfilePictureUrl` - Get profile picture URL
- `generateUploadUrl` - Generate upload URL for profile pictures

### Directory Module
- `getServiceCategories` - Get all service categories
- `getContactsByCategory` - Get contacts by category
- `getContactsByLocation` - Get contacts by location
- `getContactById` - Get a specific contact by ID
- `searchContacts` - Search contacts by query
- `createAdminContact` - Create a new contact
- `updateAdminContact` - Update an existing contact
- `deleteAdminContact` - Delete a contact

### Locations Module
- `getRootLocations` - Get root locations (countries)
- `getChildLocations` - Get children of a location
- `getAll` - Get all locations
- `getById` - Get location by ID
- `search` - Search locations
- `getLocationPath` - Get full location path for breadcrumbs

## Functions to Remove for MVP

### Advanced Analytics (Remove for MVP)
- `getAnalyticsStats`
- `getTopContributors`
- `getTopSearches`
- `getCategoryPerformance`
- `getTopLikedServices`
- `getZeroResultSearches`

### Advanced Admin Features (Remove for MVP)
- `getAllUsersForAdmin`
- `updateUserAsAdmin`
- `getAllAdminContacts`
- `getFeaturedServiceCategories`
- `getDirectoryScreenData`
- `getAllDirectoryContacts`

### Reviews/Ratings (Remove for MVP)
- `getReviewsByProvider`
- `addReview`

### Collections/Banners (Remove for MVP)
- All functions in `collections.ts`
- All functions in `banners.ts`
- All functions in `featureflags.ts`

### Community Talent (Remove for MVP)
- `getCommunityTalent`

## Simplified Schema for MVP

Focus on these tables:
1. `users` - User profiles
2. `locations` - Geographic hierarchy
3. `serviceCategories` - Service categories
4. `adminContacts` - Directory contacts

Remove these tables for MVP:
1. `collections` - Collections of contacts
2. `banners` - Banner images
3. `featureFlags` - Feature toggles
4. `submissions` - User submissions
5. `searchQueries` - Search logging
6. `roles` - User roles (if not needed for MVP)

## Benefits of Simplification

1. **Faster Development** - Fewer functions to maintain
2. **Easier Testing** - Smaller surface area
3. **Better Performance** - Less code to deploy
4. **Clearer Focus** - Concentrate on core features
5. **Reduced Complexity** - Simpler data models

## Implementation Strategy

1. Comment out or remove non-essential functions
2. Simplify the schema to only include essential tables
3. Focus on core user flows:
   - User registration/login
   - Browsing directory by category/location
   - Searching for contacts
   - Viewing contact details
   - Adding/editing contacts (admin functionality)

## When to Re-add Functions

Re-add advanced features after MVP launch:
1. Analytics - After gaining initial users
2. Reviews/Ratings - After establishing user base
3. Collections/Banners - For marketing campaigns
4. Advanced Admin - As team grows
5. Community Features - For engagement

This approach allows you to ship faster with a solid foundation that can be extended later.