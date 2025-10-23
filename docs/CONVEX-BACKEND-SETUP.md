# 🔧 Convex Backend Setup for Copied Prototype

## What the Prototype Expects

Your copied `src/` expects these Convex functions:

### **Directory Functions** (`convex/directory.ts`)
- `api.directory.getServiceCategories()` → ServiceCategory[]
- `api.directory.getContactsByCategory({ categoryName })` → { featured: [], regular: [] }
- `api.directory.getLocalContactById({ contactId })` → AdminLocalContact | null
- `api.directory.getCommunityTalent({ searchQuery })` → User[]

### **User Functions** (`convex/users.ts`)
- `api.users.getCurrentUser()` → User | null
- `api.users.getById({ userId })` → User | null
- `api.users.upsertUser({ name, phone, imageUrl })` → Id
- `api.users.updateProfile({ name, bio, profilePicture, ... })` → { success: boolean }

---

## Step 1: Update `convex/directory.ts`

Replace entire file:

```typescript
import { query } from "./_generated/server";
import { v } from "convex/values";

export const getServiceCategories = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("serviceCategories").collect();
  },
});

export const getContactsByCategory = query({
  args: { categoryName: v.string() },
  handler: async (ctx, { categoryName }) => {
    const contacts = await ctx.db
      .query("adminContacts")
      .withIndex("by_category", (q) => q.eq("category", categoryName))
      .collect();
    
    contacts.sort((a, b) => a.name.localeCompare(b.name));
    
    const featured = contacts.filter(c => c.isFeatured);
    const regular = contacts.filter(c => !c.isFeatured);
    
    return { featured, regular };
  },
});

export const getLocalContactById = query({
  args: { contactId: v.optional(v.id("adminContacts")) },
  handler: async (ctx, { contactId }) => {
    if (!contactId) return null;
    return await ctx.db.get(contactId);
  },
});

export const getCommunityTalent = query({
  args: { searchQuery: v.optional(v.string()) },
  handler: async (ctx, { searchQuery }) => {
    const users = await ctx.db.query("users").collect();
    
    let results = users.filter(u => 
      u.showInDirectory && u.professionalSkill
    );
    
    if (searchQuery && searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      results = results.filter(u => 
        u.name.toLowerCase().includes(query) ||
        u.professionalSkill?.toLowerCase().includes(query)
      );
    }
    
    return results;
  },
});
```

---

## Step 2: Update `convex/users.ts`

Replace entire file:

```typescript
import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const getCurrentUser = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return null;

    const user = await ctx.db
      .query("users")
      .withIndex("by_phone", (q) => q.eq("phoneNumber", identity.subject))
      .first();

    return user ?? null;
  },
});

export const getById = query({
  args: { userId: v.optional(v.id("users")) },
  handler: async (ctx, { userId }) => {
    if (!userId) return null;
    return await ctx.db.get(userId);
  },
});

export const upsertUser = mutation({
  args: {
    name: v.string(),
    phone: v.string(),
    imageUrl: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const existingUser = await ctx.db
      .query("users")
      .withIndex("by_phone", (q) => q.eq("phoneNumber", identity.subject))
      .first();

    if (existingUser) {
      await ctx.db.patch(existingUser._id, {
        name: args.name,
        profilePicture: args.imageUrl,
      });
      return existingUser._id;
    }

    const defaultRole = await ctx.db
      .query("roles")
      .filter((q) => q.eq(q.field("key"), "user"))
      .first();

    if (!defaultRole) throw new Error("Default role not found");

    const userId = await ctx.db.insert("users", {
      name: args.name,
      phoneNumber: identity.subject,
      profilePicture: args.imageUrl,
      bio: "New community member",
      dateJoined: Date.now(),
      roleId: defaultRole._id,
      showInDirectory: false,
    });

    return userId;
  },
});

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

    const user = await ctx.db
      .query("users")
      .withIndex("by_phone", (q) => q.eq("phoneNumber", identity.subject))
      .first();

    if (!user) throw new Error("User not found");

    await ctx.db.patch(user._id, {
      name: args.name,
      bio: args.bio,
      profilePicture: args.profilePicture,
      occupation: args.occupation,
      professionalSkill: args.professionalSkill,
      showInDirectory: args.showInDirectory,
    });

    return { success: true };
  },
});
```

---

## Step 3: Update `convex/seed.ts`

Copy from prototype:

```bash
cp reference/prototype/convex/seed.ts convex/seed.ts
```

---

## Step 4: Test

```bash
# Start Convex
npx convex dev

# In dashboard, run seed
# Functions → seed:seedDatabase → Run

# Start frontend
npm run dev
```

---

## ✅ Expected Result

- ✅ Directory shows 6 categories
- ✅ Click category → See contacts (featured first)
- ✅ Profile works with Clerk
- ✅ Can edit profile
- ✅ Community talent page works

---

**That's it! Your prototype src/ + these Convex functions = Working app!**
