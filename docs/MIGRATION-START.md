# Migration Quick Start Guide

## ✅ Setup Complete!

The prototype is now available at `reference/prototype/` as a git submodule.

---

## 🚀 Next Steps - Day 1 (Foundation)

### **Step 1: Copy Schema Tables**

Copy these tables from `reference/prototype/convex/schema.ts` to your `convex/schema.ts`:

```typescript
// 1. users table (simplified for Clerk)
users: defineTable({
  name: v.string(),
  profilePicture: v.optional(v.string()),
  roleId: v.id("roles"),
  phoneNumber: v.string(),
  bio: v.string(),
  occupation: v.optional(v.string()),
  professionalSkill: v.optional(v.string()),
  showInDirectory: v.optional(v.boolean()),
  dateJoined: v.number(),
}).index('by_phone', ['phoneNumber'])

// 2. roles table
roles: defineTable({
  name: v.string(),
  key: v.string(),
  permissions: v.array(v.string()),
})

// 3. serviceCategories table
serviceCategories: defineTable({
  name: v.string(),
  icon: v.string(),
  color: v.optional(v.string()),
})

// 4. adminContacts table
adminContacts: defineTable({
  name: v.string(),
  number: v.string(),
  area: v.string(),
  category: v.string(),
  avatar: v.optional(v.string()),
  isVerified: v.optional(v.boolean()),
  isFeatured: v.optional(v.boolean()),
  description: v.optional(v.string()),
  isLaunchPartner: v.optional(v.boolean()),
}).index("by_category", ["category"])

// 5. featureFlags table
featureFlags: defineTable({
  key: v.string(),
  value: v.boolean(),
  description: v.string(),
}).index("by_key", ["key"])

// 6. userContacts table (optional for MVP)
userContacts: defineTable({
  userId: v.id("users"),
  name: v.string(),
  number: v.string(),
  avatar: v.optional(v.string()),
}).index("by_user", ["userId"])
```

### **Step 2: Copy Seed Data**

Create `convex/seed.ts` and copy the seed function from `reference/prototype/convex/seed.ts`:

- ✅ Copy roles seed (3 roles: Community Member, Manager, Super Admin)
- ✅ Copy serviceCategories seed (6 categories)
- ✅ Copy adminContacts seed (19 contacts)
- ✅ Copy featureFlags seed (24 flags)

**Skip:** users seed (Clerk will handle auth, users created on signup)

### **Step 3: Test Foundation**

```bash
# Start Convex
npm run dev:backend

# Or
npx convex dev

# Open Convex dashboard
npx convex dashboard

# Run seed function in dashboard
# Functions → seed:seedDatabase → Run
```

**Verify:**
- ✅ Tables created in Convex
- ✅ Seed data visible in dashboard
- ✅ No schema errors

---

## 📁 Files to Copy Reference

### **Immediate (Day 1)**
- `reference/prototype/convex/schema.ts` → Schema tables
- `reference/prototype/convex/seed.ts` → Seed data

### **Day 2 (Directory Feature)**
- `reference/prototype/convex/directory.ts` → Directory queries
- `reference/prototype/src/modules/directory/directorycomponents.tsx` → UI components
- `reference/prototype/src/modules/directory/screens/DirectoryScreen.tsx` → Main screen

### **Day 3 (Profile Feature)**  
- `reference/prototype/convex/users.ts` → User queries
- `reference/prototype/src/modules/user/userscreens.tsx` → Profile screen

### **Day 4 (Navigation)**
- `reference/prototype/src/shared/domain.tsx` → AppBar, NavBar
- `reference/prototype/src/shared/ui.tsx` → UI components

---

## 🎯 Quick Commands

```bash
# View prototype structure
tree reference/prototype/src -L 2

# View a specific file
cat reference/prototype/convex/schema.ts

# Copy a file
cp reference/prototype/convex/seed.ts convex/

# Search for specific code
grep -r "CategoryCard" reference/prototype/src/

# Update prototype submodule
git submodule update --remote reference/prototype
```

---

## 📋 Day 1 Checklist

- [ ] Copy 6 schema tables to `convex/schema.ts`
- [ ] Copy seed function to `convex/seed.ts`
- [ ] Run `npx convex dev`
- [ ] Run seed in Convex dashboard
- [ ] Verify tables have data
- [ ] Commit changes: "feat: Add schema and seed data from prototype"

**When done with Day 1, you're ready for Day 2!**

---

## 🆘 Quick Reference

**Prototype Path:** `reference/prototype/`

**Key Folders:**
- Schema: `reference/prototype/convex/schema.ts`
- Seed: `reference/prototype/convex/seed.ts`  
- Directory: `reference/prototype/src/modules/directory/`
- Profile: `reference/prototype/src/modules/user/`
- UI: `reference/prototype/src/shared/ui.tsx`

**Migration Guide:** `reference/prototype/MIGRATION-TO-TEMPLATE.md`

---

**Start with Day 1 now! Copy schema and seed, then test. When working, come back for Day 2 instructions.**
