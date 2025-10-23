# Remaining Implementation Steps

## COMPLETED TASKS ✅
- ✅ Updated directory module (screens, components, hooks) to match prototype
- ✅ Updated user module (screens, components, hooks) to match prototype
- ✅ Updated admin module (screens, components, hooks) to match prototype
- ✅ Created analytics functionality with real backend queries
- ✅ Updated Convex schema to match prototype structure
- ✅ Created seed data based on prototype mock data

## REMAINING TASKS TO COMPLETE

### 1. UPDATE SHARED TYPES
**File:** `src/shared/types.ts`

Update interfaces to match new schema:
```typescript
// Update User interface
export interface User {
  // ... existing fields
  savedProviderIds?: string[];
  contributionCount?: number;
  reviewCount?: number;
  helpfulVotesGiven?: number;
  // Change locationId type
  locationId?: string | null;
}

// Add new interfaces
export interface Collection {
  _id: string;
  key: string;
  title: string;
  description?: string;
  order: number;
  isVisible: boolean;
  type: 'manual' | 'dynamic';
}

// Update AdminLocalContact interface
export interface AdminLocalContact {
  // ... existing fields
  collectionIds?: string[];
  is247?: boolean;
  reviews?: Review[];
  helpfulCount?: number;
  notHelpfulCount?: number;
  feedbackRecords?: FeedbackRecord[];
}

// Remove color/isFeatured from ServiceCategory
export interface ServiceCategory {
  _id: string;
  name: string;
  icon: string;
  // Remove: color?, isFeatured?
}
```

### 2. UPDATE USER HOOKS
**File:** `src/modules/user/userhooks.ts`

- Update `useUser` hook to handle new user schema fields
- Update profile update logic to work with new fields
- Replace separate savedProviders table logic with embedded `savedProviderIds`

Key changes:
```typescript
// Update useUser to handle new fields
export function useUser(userId: string | undefined | null) {
  // Handle savedProviderIds instead of separate table
}

// Update updateProfile to use new field names
const mappedPayload = {
  name: payload.name,
  bio: payload.bio,
  profilePictureId: payload.profilePicture,
  professionalSkill: payload.professionalSkill,
  showInDirectory: payload.showInDirectory,
  savedProviderIds: payload.savedProviderIds,
};
```

### 3. UPDATE DIRECTORY HOOKS
**File:** `src/modules/directory/directoryhooks.ts`

- Update `useDirectoryData` to work with collections table instead of frontend-generated collections
- Add collection-related queries if needed

Key changes:
```typescript
export function useDirectoryData() {
  // Query collections from database instead of generating locally
  const collections = useQuery(api.collections.getAll, {});
  // Update data processing logic
}
```

### 4. UPDATE ADMIN HOOKS
**File:** `src/modules/admin/hooks/adminhooks.ts`

- Update all hooks to work with new schema structure
- Update form data hooks to work with updated adminContacts schema

Key changes:
- Update `useAllAdminContacts` to handle new adminContacts fields
- Update create/update hooks to work with new schema
- Update form data queries

### 5. UPDATE UI COMPONENTS
**Files:** All component files that import types

- Update any components that reference old schema fields
- Fix any TypeScript errors from schema changes
- Update type imports throughout the codebase

Common updates needed:
```typescript
// Update imports
import { User, AdminLocalContact, Collection } from '../../../shared/types';

// Update component props/types
interface Props {
  user: User; // Now includes new fields
  contact: AdminLocalContact; // Now includes reviews, etc.
}
```

### 6. SEED THE DATABASE
**File:** `convex/seedData.ts` (already created)

Run the seed mutation:
```bash
# After deploying schema changes, run seed mutation
npx convex run seedData:seedDatabase
```

### 7. TEST AND FIX ISSUES
- Test all screens load without errors
- Test CRUD operations work
- Test analytics display correctly
- Fix any remaining runtime errors

## CRITICAL SCHEMA CHANGES MADE

### Users Table
- Added: `savedProviderIds`, `contributionCount`, `reviewCount`, `helpfulVotesGiven`
- Changed: `locationId` to `v.optional(v.union(v.id("locations"), v.null()))`

### New Tables Added
- `collections` - For organizing provider collections
- `submissions` - For user submissions (listings, reports)
- `searchQueries` - For analytics (optional for MVP)

### AdminContacts Table
- Added: `collectionIds`, `is247`, `reviews`, `helpfulCount`, `notHelpfulCount`, `feedbackRecords`
- Removed: Old rating object, isFeatured, isLaunchPartner
- Updated: Review structure to match prototype

### Other Changes
- Updated locations, banners, serviceCategories to match prototype
- Updated featureFlags structure

## FILES TO CHECK FOR UPDATES

### High Priority
1. `src/shared/types.ts` - Update all interfaces
2. `src/modules/user/userhooks.ts` - Update user logic
3. `src/modules/directory/directoryhooks.ts` - Update directory logic
4. `src/modules/admin/hooks/adminhooks.ts` - Update admin logic

### Medium Priority
5. All component files importing shared types
6. Form components that handle data submission
7. Display components that show user/contact data

### Low Priority
8. Test files
9. Storybook stories
10. Documentation

## PRIORITY ORDER
1. **Update types first** (will cause many TypeScript errors until done)
2. **Update hooks to work with new types**
3. **Update components**
4. **Test functionality**
5. **Seed database**

## VERIFICATION CHECKLIST
- [ ] All screens load without TypeScript errors
- [ ] User profiles display correctly with new fields
- [ ] Provider listings show with reviews/ratings
- [ ] Admin panels work with new data structure
- [ ] Analytics show real data
- [ ] Search and filtering work
- [ ] CRUD operations function properly

## MVP SCOPE REMINDER
- ✅ User authentication and profiles
- ✅ Directory browsing and search
- ✅ Provider details and contact
- ✅ Admin management
- ✅ Analytics dashboard
- ❌ Reviews/ratings system (deferred)
- ❌ Advanced collections (deferred)
- ❌ News/articles (excluded)
- ❌ Onboarding (excluded)

This will complete the implementation to match the prototype's data structure and functionality.</content>
</xai:function_call">Successfully created file /home/rafi/Documents/projects/amarapp/REMAINING_IMPLEMENTATION_STEPS.md
