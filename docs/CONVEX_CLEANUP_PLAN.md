# Convex Cleanup Plan

This document outlines which Convex functions and files should be kept or removed based on the MVP requirements and current usage.

## Functions to KEEP (Currently Used in Frontend)

### Essential Modules
1. **Users Module** - All functions currently used in frontend
   - `getCurrentUser`
   - `getById`
   - `getAllUsersForAdmin`
   - `updateUserAsAdmin`
   - `updateProfile`
   - `generateUploadUrl`
   - `upsertUser`

2. **Directory Module** - All functions currently used in frontend
   - `getContactsByCategory`
   - `getContactById`
   - `getDirectoryScreenData`
   - `searchContacts`
   - `getAllAdminContacts`
   - `createAdminContact`
   - `updateAdminContact`
   - `deleteAdminContact`
   - `addReview`

3. **Locations Module** - All functions currently used in frontend
   - `getAll`
   - `search`
   - `getById`
   - `createLocation`
   - `updateLocation`
   - `deleteLocation`

4. **Roles Module** - Currently used in frontend
   - `getById`

5. **Service Categories Module** - Currently used in frontend
   - `getAll`
   - `createCategory`
   - `updateCategory`
   - `deleteCategory`

6. **Banners Module** - Currently used in frontend
   - `getActiveBanners`
   - `createBanner`
   - `updateBanner`
   - `deleteBanner`
   - `getAllBanners`
   - `fixInvalidImageUrls`

### Admin Panel Requirements
All admin panel functions are needed for the MVP since it's a core feature:
- User management
- Listing management
- Category management
- Location management
- Banner management

## Functions to REMOVE (Not Used in MVP)

### Advanced Analytics (Remove for MVP)
These functions are not currently used in the frontend:
- `getAnalyticsStats`
- `getTopContributors`
- `getTopSearches`
- `getCategoryPerformance`
- `getTopLikedServices`
- `getZeroResultSearches`

### Advanced Admin Features (Remove for MVP)
These functions are not currently used in the frontend:
- `getAllUsersForAdmin` (already used, so KEEP)
- `updateUserAsAdmin` (already used, so KEEP)
- `getAllAdminContacts` (already used, so KEEP)
- `getFeaturedServiceCategories`
- `getDirectoryScreenData` (already used, so KEEP)
- `getAllDirectoryContacts`

### Reviews/Ratings (KEEP for MVP)
Per user instruction, keep reviews functionality:
- `getReviewsByProvider`
- `addReview` (already used, so KEEP)

### Collections/Banners (KEEP for MVP)
Per user instruction, keep banners functionality:
- All banner functions are already used, so KEEP

### Community Talent (Remove for MVP)
- `getCommunityTalent`

## Tables to KEEP in Schema
1. `users` - User profiles
2. `locations` - Geographic hierarchy
3. `serviceCategories` - Service categories
4. `adminContacts` - Directory contacts
5. `roles` - User roles
6. `banners` - Banner images
7. `collections` - Collections of contacts (needed for featured listings)

## Tables to REMOVE for MVP
1. `featureFlags` - Feature toggles (unless actively used)
2. `submissions` - User submissions (unless actively used)
3. `searchQueries` - Search logging (unless actively used)

## Implementation Steps

1. **Identify unused backend functions** - Check which functions are not referenced in frontend hooks
2. **Remove unused functions** - Delete functions not needed for MVP
3. **Clean up schema** - Remove tables not needed for MVP
4. **Update documentation** - Reflect changes in documentation
5. **Test functionality** - Ensure all essential features still work

## Benefits of Cleanup

1. **Smaller bundle size** - Fewer functions deployed
2. **Faster development** - Less code to maintain
3. **Clearer focus** - Concentrate on core MVP features
4. **Better performance** - Reduced complexity
5. **Easier debugging** - Smaller surface area

## When to Re-add Functions

Re-add advanced features after MVP launch:
1. Analytics - After gaining initial users
2. Advanced search features - For improved UX
3. Community features - For engagement
4. Feature flags - For controlled rollouts