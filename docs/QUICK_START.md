# 🚀 QUICK START GUIDE - Get App Running in 5 Minutes

Follow these steps in order to get your app running with data.

---

## ✅ STEP 1: Start Convex Backend (1 minute)

```bash
# Terminal 1 - Start Convex
cd amarapp
npx convex dev
```

**Wait for:** "Convex functions ready" message

Keep this terminal running!

---

## ✅ STEP 2: Seed the Database (2 minutes)

Open a **new terminal**:

```bash
# Terminal 2 - Seed data
cd amarapp

# Run the seed function
npx convex run seed:seedAll
```

**Expected output:**
```
✓ Seeded 3 roles
✓ Seeded 3 users  
✓ Seeded 10+ service categories
✓ Seeded 20+ admin contacts
✓ Seeded 4+ locations
✓ Seeded 4+ collections
✓ Database seeded successfully!
```

**Verify in Convex Dashboard:**
1. Go to: https://dashboard.convex.dev
2. Navigate to your project
3. Click **Data** tab
4. Check tables have data:
   - `roles` (3 rows)
   - `users` (3 rows)
   - `serviceCategories` (6+ rows)
   - `adminContacts` (10+ rows)
   - `locations` (4+ rows)

---

## ✅ STEP 3: Start Frontend (1 minute)

```bash
# Terminal 3 - Start frontend
cd amarapp
npm run dev
```

**Wait for:** "Local: http://localhost:5174"

---

## ✅ STEP 4: Test Sign In (1 minute)

1. Open browser: http://localhost:5174

2. You'll be redirected to sign in

3. Click sign in and use Clerk's test mode

4. After sign in, you should see:
   - ✅ Directory screen with categories
   - ✅ Provider cards
   - ✅ Bottom navigation working

---

## 🐛 TROUBLESHOOTING

### Problem: "No data showing"

**Solution 1: Check Convex is running**
```bash
# You should see this in Terminal 1:
# ✓ Convex functions ready
# Watching for file changes...
```

**Solution 2: Re-seed database**
```bash
npx convex run seed:seedAll
```

**Solution 3: Check browser console**
- Press F12
- Look for errors
- Most common: "Failed to fetch" = Convex not running

---

### Problem: "User not found" error

**Solution: Manually create user in Convex**

1. Go to Convex Dashboard → Data → `users`
2. Click "Add Document"
3. Paste this JSON (replace YOUR_CLERK_ID):

```json
{
  "name": "Test User",
  "phoneNumber": "+8801234567890",
  "bio": "Test user bio",
  "roleId": "<COPY_ROLE_ID_FROM_ROLES_TABLE>",
  "clerkUserId": "YOUR_CLERK_USER_ID_HERE",
  "onboardingCompleted": false,
  "status": "active",
  "profilePicture": null,
  "dateJoined": 1234567890000
}
```

4. Get your Clerk User ID:
   - Sign in to the app
   - Open browser console
   - Type: `localStorage.getItem('clerk-db-jwt')`
   - Or check Clerk Dashboard → Users → Your user → User ID

---

### Problem: "Query failing" errors

**Check:**
1. ✅ Convex dev is running (Terminal 1)
2. ✅ No errors in Convex terminal
3. ✅ Database has data (Convex Dashboard)
4. ✅ `.env.local` has correct URLs:
   ```
   VITE_CONVEX_URL=http://127.0.0.1:3210
   VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
   ```

---

## 📊 SUCCESS CHECKLIST

You're all set when you see:

- [ ] ✅ Terminal 1: Convex dev running, no errors
- [ ] ✅ Terminal 3: Frontend running, no errors
- [ ] ✅ Browser: Directory screen shows categories
- [ ] ✅ Browser: Can see provider cards
- [ ] ✅ Browser: Navigation tabs work
- [ ] ✅ Browser Console: No red errors
- [ ] ✅ Convex Dashboard: All tables have data

---

## 🎯 WHAT TO DO NEXT

Now that everything is running:

1. **Test Navigation:**
   - Click on a category
   - Click on a provider
   - Use bottom tabs
   - Go to profile

2. **Test Admin Panel:**
   - Navigate to `/admin`
   - View analytics
   - Manage listings

3. **Add More Data:**
   - Use admin panel to add providers
   - Add more categories
   - Upload images

---

## 📞 STILL NOT WORKING?

**Share these details:**

1. **Terminal 1 Output** (Convex dev):
   ```
   Copy last 20 lines from Terminal 1
   ```

2. **Browser Console Errors**:
   - Press F12 → Console
   - Copy any red error messages

3. **Convex Dashboard**:
   - Screenshot of Data tab
   - How many rows in each table?

4. **Environment**:
   ```bash
   cat .env.local | grep VITE_
   ```

---

## 🔥 NUCLEAR OPTION - Fresh Start

If nothing works, reset everything:

```bash
# 1. Stop all terminals (Ctrl+C)

# 2. Clear Convex data
# Go to Convex Dashboard → Data → Delete all documents from all tables

# 3. Re-seed
npx convex dev  # Terminal 1
npx convex run seed:seedAll  # Terminal 2

# 4. Restart frontend
npm run dev  # Terminal 3

# 5. Clear browser cache
# Press Ctrl+Shift+R (hard reload)
```

---

## ✨ TIPS

- **Keep Terminal 1 (Convex) always running**
- **Watch for errors in Convex terminal** - they show query issues
- **Use Convex Dashboard** to test queries directly
- **Check browser Network tab** if data not loading
- **Hard reload (Ctrl+Shift+R)** if seeing old data

---

**Happy coding! 🎉**