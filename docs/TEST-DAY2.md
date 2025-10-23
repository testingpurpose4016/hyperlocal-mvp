# Day 2 Testing Checklist

## ✅ What You've Built

- ✅ `convex/directory.ts` - 4 queries
- ✅ `src/components/CategoryCard.tsx` - Category UI with icons
- ✅ `src/components/ContactCard.tsx` - Contact UI with call button
- ✅ `src/pages/DirectoryPage.tsx` - Main directory
- ✅ `src/pages/CategoryDetailPage.tsx` - Contact list
- ✅ React Router routing
- ✅ No manual types - using Convex `Doc<>` directly ✨

---

## 🚀 Test Now (5 mins)

### **Step 1: Start Both Servers**

```bash
# Terminal 1: Convex backend
npm run dev:backend

# Terminal 2: Frontend
npm run dev:frontend

# Or run both together:
npm run dev
```

### **Step 2: Verify Seed Data**

Before testing frontend, make sure database is seeded:

1. Open: http://127.0.0.1:3212 (Convex dashboard)
2. Go to **Data** tab
3. Check **serviceCategories** has 6 rows
4. Check **adminContacts** has 19 rows

**If not seeded:**
- Go to **Functions** tab
- Run `seed:seedDatabase`

### **Step 3: Test Directory Page**

**Open:** http://localhost:5173/directory

**Check:**
- ✅ See heading "Service Directory"
- ✅ See 6 category cards in a grid
- ✅ Each card has:
  - Icon (colored circle background)
  - Colored top border
  - Category name
  - Hover effect (shadow increases)

**Categories should be:**
1. Emergency Services (red)
2. Healthcare (blue)
3. Education (purple)
4. Local Business (orange)
5. Government (green)
6. Home Services (gray)

### **Step 4: Test Category Click**

**Action:** Click "Emergency Services"

**Check:**
- ✅ URL changes to `/directory/Emergency%20Services`
- ✅ See back arrow button
- ✅ See heading "Emergency Services"
- ✅ See 3 contacts:
  - Fire Department (101)
  - Police Station (100)
  - Ambulance (102)

### **Step 5: Test Contact Cards**

For each contact, verify:
- ✅ Avatar (first letter in colored circle)
- ✅ Name displayed
- ✅ Blue checkmark for verified contacts
- ✅ Description text
- ✅ Area location with pin icon
- ✅ Green call button (phone icon)

### **Step 6: Test Call Button**

**Action:** Click green phone button on any contact

**Check:**
- ✅ Opens phone dialer (on mobile)
- ✅ URL is `tel:XXX` (on desktop, may do nothing)

### **Step 7: Test Back Navigation**

**Action:** Click back arrow

**Check:**
- ✅ Returns to directory page
- ✅ 6 categories still visible

### **Step 8: Test All Categories**

Click each category and verify contact count:

1. **Emergency Services** → 3 contacts ✅
   - Fire, Police, Ambulance

2. **Healthcare** → 3 contacts ✅
   - City Hospital, Community Clinic, Central Pharmacy

3. **Education** → 3 contacts ✅
   - City College, Bright Minds School, Rahim's Tutoring

4. **Local Business** → 4 contacts ✅
   - Fresh Grocers, Corner Cafe, Reliable Hardware, Modern Tailors

5. **Government** → 3 contacts ✅
   - City Hall, Post Office, Utility Payment Center

6. **Home Services** → 3 contacts ✅
   - Quick Plumbers, Sparky Electricians, Clean Sweep

### **Step 9: Check Console**

**Action:** Open browser DevTools (F12) → Console tab

**Check:**
- ✅ No errors
- ✅ No warnings about missing types
- ✅ Convex queries successful

### **Step 10: Test Mobile Responsive**

**Action:** Resize browser to mobile width (375px)

**Check:**
- ✅ Categories show in 2 columns
- ✅ All UI elements fit screen
- ✅ Touch targets large enough
- ✅ Text readable

---

## ✅ Success Criteria

When all these work, Day 2 is **COMPLETE**:

- ✅ Directory shows 6 categories with icons/colors
- ✅ Click category → See correct contacts
- ✅ All 19 contacts display properly
- ✅ Verified badges show
- ✅ Call buttons work
- ✅ Back navigation works
- ✅ No console errors
- ✅ No TypeScript errors
- ✅ Mobile responsive

---

## 🚨 Troubleshooting

### **Issue: No categories showing**

**Fix:**
1. Check Convex dev is running
2. Run seed in dashboard
3. Check browser console for errors

### **Issue: Icons not showing**

**Fix:**
```bash
# Make sure lucide-react is installed
npm install lucide-react
```

### **Issue: TypeScript errors**

**Fix:**
- Check imports use `Doc<>` from `convex/_generated/dataModel`
- Run `npm run dev:backend` to regenerate types

### **Issue: Routing not working**

**Fix:**
- Make sure react-router-dom is installed
- Check App.tsx has `<BrowserRouter>` wrapper
- Check Routes are defined

### **Issue: Call button does nothing**

**Expected:** Call buttons only work on mobile devices with phone capability. On desktop, they may do nothing or open system dialer if available.

---

## 🎉 Day 2 Complete!

When all tests pass, you have:
- ✅ Working directory with 6 categories
- ✅ 19 contacts across all categories
- ✅ Beautiful UI with Tailwind
- ✅ Call functionality
- ✅ Navigation
- ✅ No manual type definitions (using Convex auto-gen) ✨

**Time to celebrate! 🚀**

---

## 📊 Progress

- ✅ **Day 1:** Schema + Seed
- ✅ **Day 2:** Directory Feature
- ⏳ **Day 3:** Search + Filters
- ⏳ **Day 4:** Profile Feature
- ⏳ **Day 5:** Navigation + Deploy

**You're 40% done with the MVP! 🎯**
