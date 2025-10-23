# Testing Guide - Day 1 Verification

## ✅ Verify Day 1 Setup

Before starting Day 2, verify your Convex database is properly seeded.

### **Step 1: Check Convex is Running**

```bash
# Check if Convex dev is running
pgrep -f "convex dev"

# If not running, start it:
npm run dev:backend
# Or
npx convex dev
```

### **Step 2: Open Convex Dashboard**

```bash
npx convex dashboard
```

This opens: `http://127.0.0.1:3212`

### **Step 3: Run Seed Function**

In the Convex dashboard:

1. Click **"Functions"** in left sidebar
2. Find **"seed:seedDatabase"**
3. Click **"Run"**
4. Click **"Run"** again (no args needed)
5. Wait 5-10 seconds
6. Should see: `{"message": "Database seeded successfully"}`

### **Step 4: Verify Tables Have Data**

In the Convex dashboard, click **"Data"** tab:

**Check each table:**

1. **roles** → Should have 3 rows
   - Community Member (user)
   - Manager (manager)
   - Super Admin (admin)

2. **serviceCategories** → Should have 6 rows
   - Emergency Services
   - Healthcare
   - Education
   - Local Business
   - Government
   - Home Services

3. **adminContacts** → Should have 19 rows
   - Fire Department, Police, Ambulance
   - City Hospital, Community Clinic, Central Pharmacy
   - City College, Bright Minds School, Rahim's Tutoring
   - Fresh Grocers, Corner Cafe, Reliable Hardware, Modern Tailors
   - City Hall, Post Office, Utility Payment Center
   - Quick Plumbers, Sparky Electricians, Clean Sweep Services

4. **featureFlags** → Should have 24 rows
   - enableOnboarding: true
   - showNavDirectoryTab: true
   - showNavProfileTab: true
   - etc.

5. **users** → Empty (users created on signup)

6. **userContacts** → Empty (optional, users add their own)

### **Success Criteria:**

✅ Convex dev running  
✅ Seed executed without errors  
✅ 3 roles in database  
✅ 6 categories in database  
✅ 19 contacts in database  
✅ 24 feature flags in database  

---

## 🚨 Troubleshooting

### **"Database already seeded" message**

This is OK! It means seed has already run. Your data is there.

### **Seed fails with schema error**

```bash
# Push schema first
npx convex dev

# Wait for "Convex functions ready" message
# Then run seed in dashboard
```

### **No data in tables**

1. Check you clicked "Run" on the seed function
2. Check for errors in dashboard
3. Try running seed again (it should say "already seeded")

### **Convex not running**

```bash
# Start Convex
npx convex dev

# Keep this terminal open
# Open new terminal for other commands
```

---

## 🎯 When Day 1 is Complete

When all tables have data, you're ready for Day 2!

**Next:** Copy directory feature (queries + UI components)
