# 🎯 Instructions for Prototype AI: Make Convex-Ready

## Problem Statement

The frontend code can be copied directly, but Convex backend functions need to be rewritten each time. This wastes time.

**Goal:** Make prototype's Convex functions ready to copy directly to production without modification.

---

## 📋 Instructions for Prototype AI

### **Phase 1: Separate Backend from Frontend Logic (CRITICAL)**

#### **Problem:** 
Business logic is mixed in frontend components and backend functions.

#### **Solution:**

**1. Keep Convex functions PURE and SIMPLE:**

```typescript
// ❌ BAD: Complex logic in Convex
export const getContactsByCategory = query({
  handler: async (ctx, { categoryName, filters, sortBy }) => {
    let contacts = await ctx.db.query("adminContacts")...
    
    // DON'T DO THIS - too much logic in backend
    if (filters.verified) contacts = contacts.filter(...)
    if (sortBy === 'rating') contacts.sort(...)
    if (filters.featured) ...
    
    return { featured, regular, promoted, ... };
  }
});

// ✅ GOOD: Simple data fetching
export const getContactsByCategory = query({
  args: { categoryName: v.string() },
  handler: async (ctx, { categoryName }) => {
    // Just fetch and return - let frontend handle filtering/sorting
    const contacts = await ctx.db
      .query("adminContacts")
      .withIndex("by_category", q => q.eq("category", categoryName))
      .collect();
    
    return contacts;
  }
});
```

**Why:** Simple queries work in BOTH mock and real Convex. Complex logic breaks.

---

**2. Move filtering/sorting to frontend:**

```typescript
// In hooks or components
export function useContactsByCategory(categoryName: string, filters: Filters) {
  const allContacts = useQuery(api.directory.getContactsByCategory, { categoryName });
  
  // Do filtering/sorting in frontend
  return React.useMemo(() => {
    if (!allContacts) return undefined;
    
    let filtered = allContacts;
    if (filters.verified) filtered = filtered.filter(c => c.isVerified);
    if (filters.featured) filtered = filtered.filter(c => c.isFeatured);
    
    return {
      featured: filtered.filter(c => c.isFeatured),
      regular: filtered.filter(c => !c.isFeatured)
    };
  }, [allContacts, filters]);
}
```

**Why:** This works the same whether backend is mock or real.

---

### **Phase 2: Standardize Convex Function Signatures**

#### **Problem:**
Prototype functions have different signatures than production needs.

#### **Solution:**

**1. Use ONLY these arg types:**
- Primitives: `v.string()`, `v.number()`, `v.boolean()`
- Optional: `v.optional(v.string())`
- IDs: `v.id("tableName")`
- Simple objects: `v.object({ key: v.string() })`

**2. Avoid:**
- ❌ Complex nested objects
- ❌ Arrays of objects
- ❌ Union types
- ❌ Custom validators

**Example:**

```typescript
// ✅ GOOD - Simple, production-ready
export const updateProfile = mutation({
  args: {
    name: v.string(),
    bio: v.string(),
    profilePicture: v.optional(v.string()),
    occupation: v.optional(v.string()),
    professionalSkill: v.optional(v.string()),
    showInDirectory: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");
    
    const user = await ctx.db.query("users")
      .withIndex("by_phone", q => q.eq("phoneNumber", identity.subject))
      .first();
    
    if (!user) throw new Error("User not found");
    
    await ctx.db.patch(user._id, args);
    
    return { success: true };
  }
});
```

---

### **Phase 3: Remove Mock-Specific Code**

#### **Problem:**
Prototype has mock-specific patterns that need removal.

#### **Instructions:**

**1. Remove ALL artificial delays:**

```typescript
// ❌ DELETE EVERYWHERE
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));
await delay(500);
```

Use find & replace:
- Find: `const delay.*\n`
- Replace: (empty)
- Find: `await delay\(.*\);`
- Replace: (empty)

**2. Remove mock data generators:**

```typescript
// ❌ DELETE
const generateMockContact = () => ({ ... });
const MOCK_CATEGORIES = [ ... ];
```

Replace with real database queries.

**3. Remove mock conditionals:**

```typescript
// ❌ DELETE
if (process.env.USE_MOCK === 'true') {
  return MOCK_DATA;
}
```

---

### **Phase 4: Standardize Auth Pattern**

#### **Problem:**
Custom auth vs Clerk auth have different patterns.

#### **Solution:**

**Make functions work with BOTH:**

```typescript
// ✅ GOOD - Works with any auth provider
export const getCurrentUser = query({
  args: {},
  handler: async (ctx) => {
    // This works with Clerk, custom auth, or any provider
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return null;
    
    // Use a consistent user identifier
    const userId = identity.subject || identity.tokenIdentifier;
    
    const user = await ctx.db
      .query("users")
      .withIndex("by_phone", q => q.eq("phoneNumber", userId))
      .first();
    
    return user ?? null;
  }
});
```

**Key points:**
1. Always use `ctx.auth.getUserIdentity()`
2. Use `identity.subject` as user ID
3. Store in `phoneNumber` field (or add `clerkId` field)
4. Return `null` if not found (not `undefined`)

---

### **Phase 5: Return Types Must Match Schema**

#### **Problem:**
Functions return transformed data that doesn't match schema.

#### **Solution:**

**Always return database objects AS-IS:**

```typescript
// ❌ BAD - Transforms data
export const getContact = query({
  handler: async (ctx, { contactId }) => {
    const contact = await ctx.db.get(contactId);
    
    // DON'T transform here
    return {
      ...contact,
      displayName: contact.name.toUpperCase(),
      formattedPhone: formatPhone(contact.number),
      // etc.
    };
  }
});

// ✅ GOOD - Returns schema object
export const getContact = query({
  args: { contactId: v.id("adminContacts") },
  handler: async (ctx, { contactId }) => {
    // Just return the object from DB
    return await ctx.db.get(contactId);
  }
});
```

**Do transformations in frontend:**

```typescript
// In component or hook
const contact = useQuery(api.directory.getContact, { contactId });

const displayName = contact?.name.toUpperCase();
const formattedPhone = formatPhone(contact?.number);
```

---

### **Phase 6: File Organization**

#### **Instructions:**

**Keep this structure:**

```
convex/
├── schema.ts          ✅ Pure schema definition
├── seed.ts            ✅ Seed data only
├── directory.ts       ✅ Directory queries/mutations
├── users.ts           ✅ User queries/mutations
└── _generated/        ✅ Auto-generated (don't edit)
```

**In each convex file:**

```typescript
// ✅ Standard structure
import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// Queries first
export const getAll = query({ ... });
export const getById = query({ ... });

// Mutations second
export const create = mutation({ ... });
export const update = mutation({ ... });
export const remove = mutation({ ... });
```

---

### **Phase 7: Validation Rules**

#### **Problem:**
Validation logic scattered everywhere.

#### **Solution:**

**1. Basic validation in Convex (required fields only):**

```typescript
export const updateProfile = mutation({
  args: {
    name: v.string(),  // Required by schema
    bio: v.string(),   // Required by schema
  },
  handler: async (ctx, args) => {
    // Don't validate here - just save
    await ctx.db.patch(userId, args);
    return { success: true };
  }
});
```

**2. Complex validation in frontend:**

```typescript
// In component
const handleSubmit = async () => {
  // Validate BEFORE calling mutation
  if (!name.trim()) {
    showToast('Name is required', 'error');
    return;
  }
  
  if (name.length > 100) {
    showToast('Name too long', 'error');
    return;
  }
  
  // Now call mutation
  await updateProfile({ name, bio });
};
```

---

### **Phase 8: Error Handling**

#### **Instructions:**

**1. Convex functions throw simple errors:**

```typescript
export const updateProfile = mutation({
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }
    
    const user = await getUser(ctx);
    if (!user) {
      throw new Error("User not found");
    }
    
    await ctx.db.patch(user._id, args);
    return { success: true };
  }
});
```

**2. Frontend catches and handles:**

```typescript
const updateProfile = async (data) => {
  try {
    await updateProfileMutation(data);
    showToast('Success!', 'success');
  } catch (error) {
    // Handle specific errors
    if (error.message === 'Not authenticated') {
      navigate('/signin');
    } else {
      showToast(error.message, 'error');
    }
  }
};
```

---

## ✅ Checklist for Prototype AI

After making these changes, verify:

- [ ] **No artificial delays** - Search codebase for `setTimeout`, `delay(`
- [ ] **No mock data** - Search for `MOCK_`, `generateMock`
- [ ] **Simple queries** - Each function does ONE thing
- [ ] **Standard auth** - All use `ctx.auth.getUserIdentity()`
- [ ] **Schema-compliant returns** - Functions return DB objects as-is
- [ ] **Frontend filtering** - Complex logic in hooks/components
- [ ] **Simple args** - Only primitives, IDs, and optional
- [ ] **Consistent errors** - Just throw Error with message
- [ ] **No transformations in backend** - Return raw data
- [ ] **Proper imports** - Use `./_generated/server`

---

## 🎯 Benefits

After following these instructions:

1. ✅ **Convex functions copy directly** - No rewriting needed
2. ✅ **Works in both environments** - Mock and production
3. ✅ **Easy to debug** - Clear separation of concerns
4. ✅ **Type-safe** - Matches schema exactly
5. ✅ **Fast integration** - 5 minutes instead of hours

---

## 📝 Testing Checklist

After refactoring, test:

```bash
# In prototype
npx convex dev
# Should start without errors

# Copy files to production
cp prototype/convex/directory.ts production/convex/
cp prototype/convex/users.ts production/convex/

# In production
npx convex dev
# Should work immediately without changes!
```

---

## 🚀 Priority Order

**Do these first (highest impact):**

1. **Remove all delays** (5 mins)
2. **Simplify query functions** (30 mins)
3. **Standardize auth pattern** (20 mins)
4. **Move filtering to frontend** (40 mins)
5. **Clean up return types** (20 mins)

**Total time: ~2 hours for 90% easier integration**

---

**End of instructions for Prototype AI.**
