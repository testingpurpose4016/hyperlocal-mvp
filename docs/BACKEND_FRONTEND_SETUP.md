# 🔌 BACKEND & FRONTEND CONNECTION SETUP GUIDE

This guide will help you connect your Convex backend with the frontend and fix Clerk authentication issues.

---

## 📋 CURRENT STATUS

✅ **What's Working:**
- Convex schema is properly defined
- Clerk keys are configured
- Frontend components are ready
- Adapter pattern is set up correctly

❌ **What's Not Working:**
- No data in the database (empty tables)
- Clerk user creation not syncing to Convex
- Frontend queries returning empty results

---

## 🚀 STEP-BY-STEP FIX

### **Step 1: Seed the Database** (5 minutes)

You have seed data ready but need to run it. There are two ways:

#### **Option A: Using Convex Dashboard (Recommended)**

1. Make sure Convex is running:
   ```bash
   npx convex dev
   ```

2. Open the Convex dashboard: https://dashboard.convex.dev

3. Navigate to your project → Functions

4. Find and run the seed function:
   - Click on `seedData` or `seed` function
   - Click "Run" button
   - This will populate all tables with test data

#### **Option B: Using CLI**

```bash
# Make sure Convex is running first
npx convex dev

# In another terminal, run the seed function
npx convex run seedData:seedDatabase
# OR
npx convex run seed:seedAll
```

**Verify the data:**
- Open Convex Dashboard → Data
- Check that these tables have data:
  - ✅ `roles` (3 roles)
  - ✅ `users` (3 users)
  - ✅ `serviceCategories` (6+ categories)
  - ✅ `adminContacts` (10+ providers)
  - ✅ `locations` (location hierarchy)
  - ✅ `collections` (4+ collections)
  - ✅ `banners` (promotional banners)

---

### **Step 2: Fix Clerk User Sync** (10 minutes)

When a user signs in with Clerk, they need to be created in your Convex `users` table automatically.

#### **Create Clerk Webhook Handler**

**File:** `convex/http.ts` (create this file)

```typescript
import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { api } from "./_generated/api";
import { Id } from "./_generated/dataModel";

const http = httpRouter();

// Clerk webhook handler
http.route({
  path: "/clerk-webhook",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const payload = await request.json();
    
    // Verify webhook signature (optional but recommended)
    // const svix = new Svix(process.env.CLERK_WEBHOOK_SECRET);
    // ... verification code
    
    const eventType = payload.type;
    
    if (eventType === "user.created") {
      const clerkUser = payload.data;
      
      // Get default user role
      const defaultRole = await ctx.runQuery(api.roles.getByKey, { key: "user" });
      
      if (!defaultRole) {
        console.error("Default user role not found!");
        return new Response("Error: Default role not found", { status: 500 });
      }
      
      // Create user in Convex
      await ctx.runMutation(api.users.createFromClerk, {
        clerkUserId: clerkUser.id,
        phoneNumber: clerkUser.phone_numbers?.[0]?.phone_number || clerkUser.primary_phone_number_id || "",
        name: `${clerkUser.first_name || ""} ${clerkUser.last_name || ""}`.trim() || "User",
        profilePicture: clerkUser.image_url || null,
        roleId: defaultRole._id,
      });
      
      console.log(`Created user in Convex for Clerk ID: ${clerkUser.id}`);
    }
    
    if (eventType === "user.updated") {
      const clerkUser = payload.data;
      
      // Update user in Convex
      await ctx.runMutation(api.users.updateFromClerk, {
        clerkUserId: clerkUser.id,
        phoneNumber: clerkUser.phone_numbers?.[0]?.phone_number || "",
        name: `${clerkUser.first_name || ""} ${clerkUser.last_name || ""}`.trim() || "User",
        profilePicture: clerkUser.image_url || null,
      });
    }
    
    return new Response("OK", { status: 200 });
  }),
});

export default http;
```

#### **Add User Creation Functions**

**File:** `convex/users.ts` (add these functions)

```typescript
// Add this mutation to create user from Clerk
export const createFromClerk = mutation({
  args: {
    clerkUserId: v.string(),
    phoneNumber: v.string(),
    name: v.string(),
    profilePicture: v.union(v.string(), v.null()),
    roleId: v.id("roles"),
  },
  handler: async (ctx, args) => {
    // Check if user already exists
    const existing = await ctx.db
      .query("users")
      .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", args.clerkUserId))
      .first();
    
    if (existing) {
      return existing._id;
    }
    
    // Create new user
    const userId = await ctx.db.insert("users", {
      clerkUserId: args.clerkUserId,
      phoneNumber: args.phoneNumber,
      name: args.name,
      profilePicture: args.profilePicture,
      roleId: args.roleId,
      bio: "",
      onboardingCompleted: false,
      status: "active",
      dateJoined: Date.now(),
    });
    
    return userId;
  },
});

export const updateFromClerk = mutation({
  args: {
    clerkUserId: v.string(),
    phoneNumber: v.string(),
    name: v.string(),
    profilePicture: v.union(v.string(), v.null()),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", args.clerkUserId))
      .first();
    
    if (!user) {
      console.error(`User with Clerk ID ${args.clerkUserId} not found`);
      return;
    }
    
    await ctx.db.patch(user._id, {
      phoneNumber: args.phoneNumber,
      name: args.name,
      profilePicture: args.profilePicture,
    });
  },
});
```

#### **Add Role Query Function**

**File:** `convex/roles.ts` (add this if not exists)

```typescript
import { query } from "./_generated/server";
import { v } from "convex/values";

export const getByKey = query({
  args: { key: v.string() },
  handler: async (ctx, { key }) => {
    return await ctx.db
      .query("roles")
      .filter((q) => q.eq(q.field("key"), key))
      .first();
  },
});

export const getById = query({
  args: { roleId: v.id("roles") },
  handler: async (ctx, { roleId }) => {
    return await ctx.db.get(roleId);
  },
});
```

#### **Configure Clerk Webhook**

1. Go to: https://dashboard.clerk.com
2. Select your application
3. Navigate to: **Webhooks** in the sidebar
4. Click **Add Endpoint**
5. Enter URL: `https://YOUR_CONVEX_SITE_URL/clerk-webhook`
   - Get your Convex URL from the dashboard (it looks like: `https://happy-animal-123.convex.site`)
   - Full webhook URL: `https://happy-animal-123.convex.site/clerk-webhook`
6. Subscribe to events:
   - ✅ `user.created`
   - ✅ `user.updated`
7. Click **Create**
8. Copy the **Signing Secret**
9. Add to `.env.local`:
   ```
   CLERK_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxx
   ```

---

### **Step 3: Fix Query Return Types** (5 minutes)

The `getDirectoryScreenData` function needs to return the correct structure.

**File:** `convex/directory.ts`

```typescript
export const getDirectoryScreenData = query({
  args: {},
  handler: async (ctx) => {
    const categories = await ctx.db.query("serviceCategories").collect();
    return { categories }; // ✅ Must return object with categories key
  },
});
```

**File:** `convex/businessLogic/directory.ts` (update if using business logic)

Make sure it returns `{ categories }` not just the array.

---

### **Step 4: Test the Connection** (10 minutes)

#### **Test 1: Check Data in Convex**

```bash
# Open Convex dashboard
npx convex dev
```

Visit: https://dashboard.convex.dev
- Navigate to **Data** tab
- Verify all tables have data
- If empty, run seed function again

#### **Test 2: Test Query in Dashboard**

In Convex Dashboard → Functions:
1. Find `directory:getDirectoryScreenData`
2. Click "Run"
3. Should see: `{ categories: [...] }`
4. If empty, check if `serviceCategories` table has data

#### **Test 3: Test Auth Flow**

1. Start your app:
   ```bash
   npm run dev
   ```

2. Open browser: http://localhost:5174

3. Try to sign in with Clerk

4. Check Convex Dashboard → Data → users
   - A new user should appear with your Clerk ID

5. Check browser console
   - Should see no errors
   - Should see data loading

---

### **Step 5: Fix Common Issues**

#### **Issue: "No data showing in frontend"**

**Check 1: Verify queries are returning data**
```typescript
// In browser console, check:
// React DevTools → Components → DirectoryScreen → hooks
// Look for useQuery results
```

**Check 2: Verify auth is working**
```typescript
// Add this to DirectoryScreen temporarily:
const { userId, isAuthenticated } = useAuth();
console.log('Auth:', { userId, isAuthenticated });

// Should see:
// Auth: { userId: "user_xxxxx", isAuthenticated: true }
```

**Check 3: Check query parameters**
```typescript
// In browser console:
// The useQuery hook should show what it's fetching
```

#### **Issue: "User is undefined"**

**Problem:** `getCurrentUser` returns null

**Solutions:**

1. Make sure user is created in Convex `users` table
2. Check that `clerkUserId` matches Clerk's `userId`
3. Manually create user for testing:

```typescript
// In Convex Dashboard → Functions → users:createFromClerk
// Run with args:
{
  "clerkUserId": "user_YOUR_CLERK_ID_HERE",
  "phoneNumber": "+8801234567890",
  "name": "Test User",
  "profilePicture": null,
  "roleId": "<ROLE_ID_FROM_ROLES_TABLE>"
}
```

#### **Issue: "Categories not loading"**

**Check:** `convex/businessLogic/directory.ts`

Make sure `getServiceCategoriesLogic` exists and returns data:

```typescript
export const getServiceCategoriesLogic = async (ctx: any) => {
  return { categories: await ctx.db.query("serviceCategories").collect() };
};
```

---

## 🧪 TESTING CHECKLIST

After completing all steps, verify:

- [ ] ✅ Convex dev server running without errors
- [ ] ✅ All database tables have seed data
- [ ] ✅ Can sign in with Clerk (no errors in console)
- [ ] ✅ User appears in Convex `users` table after sign in
- [ ] ✅ Directory screen shows categories
- [ ] ✅ Directory screen shows provider cards
- [ ] ✅ Can click on a provider and see details
- [ ] ✅ Navigation works (bottom tabs)
- [ ] ✅ Profile screen shows user data
- [ ] ✅ No console errors related to queries

---

## 📊 DEBUGGING COMMANDS

```bash
# Check Convex connection
npx convex dev

# Check if queries work
# In Convex Dashboard, test each query manually

# Check frontend logs
# Open browser DevTools → Console
# Look for:
# - "Auth: { userId: ..., isAuthenticated: true }"
# - No red errors about queries

# Reset database (if needed)
# Delete all data from Convex Dashboard
# Re-run seed function
```

---

## 🔍 QUICK DIAGNOSTICS

### **Symptom: Blank directory screen**

**Likely causes:**
1. ❌ No data in `serviceCategories` table → Run seed
2. ❌ Query returning wrong format → Check return type
3. ❌ Not authenticated → Check Clerk setup

### **Symptom: "User not found" errors**

**Likely causes:**
1. ❌ User not in Convex database → Set up webhook or manually create
2. ❌ Wrong ID type (Clerk vs Convex) → Check `useUser` hook
3. ❌ Missing `by_clerkUserId` index → Check schema

### **Symptom: Queries hanging (loading forever)**

**Likely causes:**
1. ❌ Convex not running → Run `npx convex dev`
2. ❌ Wrong Convex URL → Check `.env.local`
3. ❌ Auth not initialized → Check `main.tsx` setup

---

## 🎯 EXPECTED RESULTS

After setup, you should see:

1. **Directory Screen:**
   - Categories grid (6 items)
   - Featured providers section
   - Collection sections (Featured, Most Reviewed, etc.)
   - Working search bar

2. **Profile Screen:**
   - User name and avatar
   - Bio section
   - Edit profile button

3. **Provider Details:**
   - Provider info
   - Contact button
   - Reviews section (empty for now)

4. **Navigation:**
   - All bottom tabs working
   - No loading spinners stuck
   - Smooth transitions

---

## 📞 NEED HELP?

If still not working:

1. Share error messages from:
   - Browser console
   - Convex dev terminal
   - Network tab (failed requests)

2. Check data in Convex Dashboard:
   - Screenshot of tables
   - Sample query results

3. Share relevant code:
   - Query hooks that aren't working
   - Component that's not rendering

---

## ✅ SUCCESS CRITERIA

You'll know everything is working when:

1. ✅ You can sign in with Clerk
2. ✅ Directory shows real data (categories & providers)
3. ✅ Clicking a provider shows details
4. ✅ Profile shows your user info
5. ✅ No errors in browser console
6. ✅ No errors in Convex terminal
7. ✅ Navigation between screens works smoothly

**Good luck! 🚀**