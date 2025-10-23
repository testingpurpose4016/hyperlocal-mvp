# 🎯 Copy Guide: Clean Prototype → Your App

## ✅ New Cleaned Prototype Structure

**Location:** `reference/prototype/`
**Source:** https://github.com/testingpurpose4016/clean-mvp-prototype.git

**What's in it:**
- ✅ Only MVP features (Directory + Profile + Auth)
- ✅ Real Convex (no mocks)
- ✅ Simplified providers
- ✅ Clean components
- ✅ Ready to copy!

---

## 📋 Step-by-Step Copy Instructions

### **Phase 1: Copy Cleaned Components (30 mins)**

#### **1. Directory Components**

```bash
# Copy the polished directory components
cp reference/prototype/src/modules/directory/directorycomponents.tsx src/components/DirectoryComponents.tsx
```

**Then fix imports in `src/components/DirectoryComponents.tsx`:**
```typescript
// Change:
from '../../shared/providers' 
from '../../shared/ui'
from '../../shared/icons'

// To:
from '../shared/providers'
from '../shared/ui'
from '../shared/icons'
```

#### **2. Directory Screens**

```bash
# Copy main directory screen
cp reference/prototype/src/modules/directory/screens/DirectoryScreen.tsx src/pages/DirectoryPage.tsx

# Copy category detail screen
cp reference/prototype/src/modules/directory/screens/ServiceListScreen.tsx src/pages/CategoryDetailPage.tsx
```

**Fix imports in both files** (change `../../` to `../`)

#### **3. Utility Files**

```bash
# Already copied, but verify they're from clean prototype:
cp reference/prototype/src/shared/icons.ts src/shared/
cp reference/prototype/src/shared/utils.ts src/shared/
cp reference/prototype/src/shared/skeletons.tsx src/shared/
```

---

### **Phase 2: Update Your Components (20 mins)**

#### **Replace App.tsx imports:**

```typescript
// In src/App.tsx, change:
import { DirectoryPage } from "./pages/DirectoryPage";
import { CategoryDetailPage } from "./pages/CategoryDetailPage";

// To use the cleaned versions:
import { DirectoryScreen } from "./pages/DirectoryPage";
import { ServiceListScreen } from "./pages/CategoryDetailPage";

// Update routes:
<Route path="/directory" element={<DirectoryScreen />} />
<Route path="/directory/:categoryName" element={<ServiceListScreen />} />
```

---

### **Phase 3: Copy UI Improvements (15 mins)**

#### **Enhanced UI Components**

Compare your `src/shared/ui.tsx` with `reference/prototype/src/shared/ui.tsx`:

**Copy these if yours is missing:**
- ActionMenu
- ConfirmationDialog
- SegmentedControl
- Better Modal
- Better BottomSheet

```bash
# Option: Replace entire ui.tsx
cp reference/prototype/src/shared/ui.tsx src/shared/ui.tsx.new
# Then manually merge the components you want
```

---

### **Phase 4: Fix Imports & Dependencies (15 mins)**

After copying, you'll need to fix:

#### **1. Remove useAppContext**

```typescript
// ❌ OLD (from prototype)
const { t, currentUser, api } = useAppContext();

// ✅ NEW (your clean version)
const currentUser = useQuery(api.users.getCurrentUser, {});
// Remove translation calls or use strings directly
```

#### **2. Remove AnalyticsService**

```typescript
// ❌ OLD
import { AnalyticsService } from '../shared/analytics';
AnalyticsService.logEvent(...);

// ✅ NEW
// Just delete these lines
```

#### **3. Simplify Search**

If DirectoryScreen imports Search:
```typescript
// ❌ OLD
import { SearchBar, ResultsView } from '../shared/components/Search';

// ✅ NEW (for now)
// Comment out search features, add later
```

---

### **Phase 5: Test & Fix Errors (20 mins)**

```bash
# Run dev
npm run dev

# Check for errors
npm run lint
```

**Common fixes:**

1. **Missing types:** Use `Doc<>` from Convex
2. **Missing hooks:** Remove or replace with useQuery
3. **Missing providers:** Use your simplified providers
4. **Import paths:** Adjust `../../` to `../`

---

## 🎯 What You'll Get

After copying:

✅ **Polished CategoryCard:**
- Animated entrance
- Colored borders
- Icon backgrounds
- Hover effects

✅ **Professional ContactCard:**
- Avatar or icon
- Verification badge
- Rating display
- Call button
- Smooth animations

✅ **Better DirectoryScreen:**
- Welcome message
- Grid layout
- Loading skeletons
- Empty states

✅ **Better ServiceListScreen:**
- Back button
- Category header
- Contact list
- Loading states

---

## 📝 Quick Reference

**Files to Copy:**
- ✅ `directorycomponents.tsx` → Components
- ✅ `DirectoryScreen.tsx` → Main page
- ✅ `ServiceListScreen.tsx` → Detail page
- ✅ `icons.ts` → Icon mapping
- ✅ `utils.ts` → Utilities
- ✅ `skeletons.tsx` → Loading states

**Files to Adapt (not direct copy):**
- ⚠️ `providers.tsx` - Keep yours (simpler)
- ⚠️ `domain.tsx` - Keep yours (already good)
- ⚠️ `App.tsx` - Keep yours (already good)

**Files to Skip:**
- ❌ `analytics.ts` - Not needed
- ❌ `auth.tsx` - You have Clerk
- ❌ Search components - Add later

---

## 🚀 Quick Start

**Fastest way to copy everything:**

```bash
cd /home/rafi/Documents/projects/amarapp

# Backup current state
git stash

# Copy all at once
cp reference/prototype/src/modules/directory/directorycomponents.tsx src/components/DirectoryComponents.tsx
cp reference/prototype/src/modules/directory/screens/DirectoryScreen.tsx src/pages/DirectoryPage.tsx
cp reference/prototype/src/modules/directory/screens/ServiceListScreen.tsx src/pages/CategoryDetailPage.tsx

# Fix imports (VS Code: Ctrl+H, find/replace)
# Change: ../../shared/ → ../shared/

# Test
npm run dev
```

---

## 💡 Pro Tips

1. **Copy one file at a time** - Test after each
2. **Fix imports immediately** - Don't let them pile up
3. **Comment out errors first** - Get it running, then fix
4. **Use TypeScript errors** - They guide you to fixes
5. **Keep your providers** - Simpler is better

---

## ✅ Success Checklist

After copying:

- [ ] `npm run dev` starts without errors
- [ ] Directory page shows 6 categories
- [ ] Categories have icons and colors
- [ ] Click category → Shows contacts
- [ ] Contacts have call buttons
- [ ] Back button works
- [ ] Animations are smooth
- [ ] No console errors
- [ ] TypeScript compiles

---

**Ready to start copying? Begin with Phase 1!**
