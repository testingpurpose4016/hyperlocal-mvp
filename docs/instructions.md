 Instructions: Matching Reference Prototype Design

Based on my analysis of your project, I can see you have:

1. **Main App** (`amarapp/`) - Real Convex + Clerk setup with working backend
2. **Reference Prototype** (`amarapp/reference/prototype/`) - Mock Convex with the desired design

Here's what's been done and what needs to be done:

## ✅ What's Already Been Done

### Backend (Convex + Clerk)
- ✅ Real Convex setup with schema
- ✅ Clerk authentication integrated
- ✅ Database queries working
- ✅ Admin, User, Directory modules created
- ✅ Basic hooks and data fetching working

### Frontend Structure
- ✅ Module structure matches prototype (directory, user, admin, auth)
- ✅ Routing setup with protected routes
- ✅ Basic components created
- ✅ Theme provider and context providers

## ❌ What's Missing (Design Issues)

### 1. **CSS/Design System Not Updated**
**Current state:** Your `src/index.css` has "Foundation Phase 1" design  
**Prototype has:** "Foundation Phase 2" with refined colors, better shadows, modern radii

**Problem:** Different CSS variables mean different look & feel

### 2. **Component Styling Doesn't Match**
**Example - BannerCarousel:**
- **Your app:** Basic rounded-2xl with gradient overlay, text overlays
- **Prototype:** Simple aspect-[16/9] rounded-xl with clean dots navigation

### 3. **Screen Layouts Different**
**Example - DirectoryScreen:**
- **Your app:** Verbose HTML with explicit gradient backgrounds, multiple wrapper divs
- **Prototype:** Clean, simpler structure using design tokens

### 4. **Missing Design Elements**
- SearchBar focus behavior
- LocationBar component styling
- Proper spacing and padding patterns
- Shadow system not applied consistently

---

## 📋 Step-by-Step Instructions to Match Design

### **Step 1: Update CSS Design System** ⏱️ 5 minutes

**File to update:** `amarapp/src/index.css`

**Action:**
```bash
# Compare the two CSS files
diff amarapp/src/index.css amarapp/reference/prototype/index.css
```

**Key changes needed:**

```css
/amarapp/src/index.css#L1-110
/* Update these CSS variables */
:root {
  /* Change from Phase 1 to Phase 2 values */
  --background: 240 10% 98%;      /* Updated */
  --primary: 145 70% 36%;         /* Modern green */
  --secondary: 240 5% 94%;        /* Lighter gray */
  --border: 240 5.9% 90%;         /* Softer borders */
  --input: 240 5.9% 88%;          /* Darker inputs */
  
  /* Update radius for sleeker look */
  --radius: 0.875rem;             /* 14px instead of 12px */
  --radius-xl: calc(var(--radius) + 6px); /* 20px */
  
  /* Update shadows - softer */
  --shadow-sm: 0 1px 2px 0px hsla(var(--shadow-color), 0.05);
  --shadow-md: 0 4px 6px -1px hsla(var(--shadow-color), 0.06), 0 2px 4px -2px hsla(var(--shadow-color), 0.06);
  --shadow-lg: 0 10px 15px -3px hsla(var(--shadow-color), 0.07), 0 4px 6px -4px hsla(var(--shadow-color), 0.07);
}

.dark {
  --background: 240 6% 10%;       /* Deep cool gray */
  --card: 240 5% 14%;             /* Lighter cards */
  --primary: 145 60% 45%;
  --secondary: 240 4% 18%;
}
```

**Full replacement:**
```bash
# Copy the prototype's CSS (but keep your tailwind import)
cp amarapp/reference/prototype/index.css amarapp/src/index.css.new

# Then manually merge, keeping your @import statements for design-system.css
```

---

### **Step 2: Update Component Styling** ⏱️ 30-60 minutes

#### **2.1 BannerCarousel Component**

**File:** `amarapp/src/modules/directory/directorycomponents.tsx`

**Current code (lines ~50-100):**
```typescript
/amarapp/src/modules/directory/directorycomponents.tsx#L50-100
// Your version has: gradient overlays, text content, hover effects
<div className="relative overflow-hidden rounded-2xl shadow-lg bg-gradient-to-br from-blue-600 to-purple-700 h-48 md:h-56">
```

**Prototype version:**
```typescript
/amarapp/reference/prototype/src/modules/directory/directorycomponents.tsx#L47-87
// Simpler, cleaner
<div className="aspect-[16/9] w-full relative overflow-hidden rounded-xl shadow-md bg-secondary">
```

**Action:** Replace your BannerCarousel component with:

```typescript
/amarapp/src/modules/directory/directorycomponents.tsx#L46-93
export const BannerCarousel: React.FC<{ banners: Banner[] }> = ({ banners }) => {
    const [page, setPage] = useState(0);
    const navigate = useNavigate();

    const bannerIndex = (page % banners.length + banners.length) % banners.length;

    const paginate = (newDirection: number) => {
        setPage(prevPage => prevPage + newDirection);
    };

    useEffect(() => {
        if (banners.length <= 1) return;
        const interval = setInterval(() => {
            paginate(1);
        }, 5000);
        return () => clearInterval(interval);
    }, [page, banners.length]);
    
    const handleClick = () => {
        if (banners[bannerIndex].link) {
            navigate(banners[bannerIndex].link);
        }
    };

    return (
        <div className="aspect-[16/9] w-full relative overflow-hidden rounded-xl shadow-md bg-secondary">
            <img
                key={page}
                src={banners[bannerIndex].image}
                alt={banners[bannerIndex].title || 'Promotional banner'}
                loading="lazy"
                className="absolute w-full h-full object-cover cursor-pointer"
                onClick={handleClick}
            />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-2">
                {banners.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setPage(i)}
                        className={`w-2 h-2 rounded-full cursor-pointer transition-all ${i === bannerIndex ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/75'}`}
                        aria-label={`Go to slide ${i + 1} of ${banners.length}`}
                    />
                ))}
            </div>
        </div>
    );
};
```

#### **2.2 CategoryGrid Component**

**Compare:**
```bash
# Check the differences
grep -A 20 "export const CategoryGrid" amarapp/src/modules/directory/directorycomponents.tsx
grep -A 20 "export const CategoryGrid" amarapp/reference/prototype/src/modules/directory/directorycomponents.tsx
```

**Action:** Update to match prototype's cleaner grid layout

#### **2.3 ContactListItem Component**

Your version is closer, but check for these details:
- Avatar should be `rounded-lg` (not circular)
- Review rating display format
- Spacing and padding

---

### **Step 3: Update Screen Layouts** ⏱️ 45-90 minutes

#### **3.1 DirectoryScreen**

**File:** `amarapp/src/modules/directory/screens/DirectoryScreen.tsx`

**Current problem:** Lines 48-78 have verbose HTML with explicit gradients

**Prototype approach:** Cleaner structure

**Action:**

```typescript
/amarapp/src/modules/directory/screens/DirectoryScreen.tsx#L48-110
return (
    <Layout appBarProps={appBarProps}>
        <div className="space-y-8 pb-8">
            {banners && banners.length > 0 && featureFlags.showPromoBanner && (
                <div className="px-4 pt-4">
                    <BannerCarousel banners={banners} />
                </div>
            )}
            
            {categories && categories.length > 0 && (
                <div className="pt-4 px-4">
                    <div className="bg-secondary rounded-2xl p-4">
                        <h2 className="text-xl font-bold mb-4">{t('directory.categories.title')}</h2>
                        <CategoryGrid categories={categories} />
                    </div>
                </div>
            )}
            
            <div className="space-y-8">
                {collections?.map((collection: any) => {
                    const isUserCollection = collection.type === 'dynamic' && collection.key === 'community_skills';
                    if (isUserCollection && featureFlags.enableCommunitySkillsDirectory) {
                        return <UserCollectionSection key={collection.key} title={collection.title} users={collection.data} viewAllLink={`/collection/${collection.key}`} />;
                    }
                    if (collection.type !== 'dynamic' || (collection.type === 'dynamic' && collection.key !== 'community_skills')) {
                        return <ProviderCollectionSection key={collection.key} title={collection.title} contacts={collection.data} viewAllLink={`/collection/${collection.key}`} />;
                    }
                    return null;
                })}
            </div>
            
            {featureFlags.enableBusinessSubmission && (
                <div className="px-4">
                    <AddListingCTA />
                </div>
            )}
        </div>
    </Layout>
);
```

**Remove:**
- All the explicit "bg-gray-50", "bg-white", "shadow-sm" divs
- "Hero Section with Search" comment section
- Verbose wrapper divs

**Keep it simple:** Use design tokens (bg-secondary, rounded-2xl) instead of explicit Tailwind classes

---

### **Step 4: Update Hooks (Keep Backend Logic)** ⏱️ 15-30 minutes

**Important:** Your hooks already work with real Convex. Don't change the query logic!

**Only update:**
- Data transformation/formatting in frontend
- Return structure to match component expectations

**Example - useDirectoryData:**

**File:** `amarapp/src/modules/directory/directoryhooks.ts`

**Check that it returns:**
```typescript
{
  collections: Collection[],    // From database or formatted
  categories: ServiceCategory[], // From database
  banners: Banner[],            // From database
  isLoading: boolean
}
```

**Your collections might need formatting:**
```typescript
// Make sure collections have this structure
{
  key: string,
  title: string,
  type: 'dynamic' | 'manual',
  data: AdminLocalContact[] | User[]
}
```

---

### **Step 5: Component Library Updates** ⏱️ 30 minutes

**File:** `amarapp/src/shared/ui.tsx`

**Check these components match prototype:**

1. **Button** - Should have variants (default, outline, ghost)
2. **Card** - Should have `isPressable` prop with hover effect
3. **Avatar** - Should support `rounded-lg` className override
4. **StarRating** - Check size prop works correctly

**Action:**
```bash
# Compare
diff amarapp/src/shared/ui.tsx amarapp/reference/prototype/src/shared/ui.tsx
```

**Focus on:**
- Hover states using design tokens
- Border radius using CSS variables
- Shadow applications

---

### **Step 6: Fix AppBar & Navigation** ⏱️ 15 minutes

**File:** `amarapp/src/shared/domain.tsx`

**Check:**
- AppBar background should be `bg-card` not `bg-white`
- Shadow should use `shadow-md` CSS variable
- Bottom navigation should use design tokens

**Prototype reference:**
```typescript
/amarapp/reference/prototype/src/shared/domain.tsx#L1-100
// Check Layout, AppBar, NavigationMenu components
```

---

### **Step 7: Test & Iterate** ⏱️ 30 minutes

**Testing checklist:**

```bash
# Start dev server
npm run dev

# Check each screen:
# 1. Directory Screen
#    - [ ] Banners look clean (not gradient heavy)
#    - [ ] Categories in bg-secondary rounded box
#    - [ ] Collections render with proper cards
#    - [ ] Overall spacing feels right

# 2. Service List Screen
#    - [ ] Contact cards match prototype
#    - [ ] Hover states work
#    - [ ] Avatars are rounded-lg

# 3. Provider Detail Screen
#    - [ ] Layout matches
#    - [ ] Buttons use correct variants
#    - [ ] Information sections styled correctly

# 4. User Profile Screen
#    - [ ] Profile card design matches
#    - [ ] Edit forms styled correctly
```

---

## 🎯 Priority Order

**Do in this order:**

1. **Step 1: CSS (5 mins)** - Foundation for everything
2. **Step 2.1: BannerCarousel (10 mins)** - Most visible difference
3. **Step 3.1: DirectoryScreen layout (30 mins)** - Main screen
4. **Step 2.2 & 2.3: Other components (30 mins)** - Supporting elements
5. **Step 6: AppBar styling (15 mins)** - Global navigation
6. **Step 7: Test everything (30 mins)** - Polish

**Total: ~2 hours for design match**

---

## 🔧 Key Principles

### **Design Token Usage**

**Instead of:**
```tsx
<div className="bg-white shadow-lg rounded-2xl border border-gray-200">
```

**Use:**
```tsx
<div className="bg-card shadow-md rounded-2xl border border-border">
```

**Why:** Design tokens adapt to theme changes and maintain consistency

### **Simplify, Don't Complicate**

**Instead of:**
```tsx
<div className="relative overflow-hidden rounded-2xl shadow-lg bg-gradient-to-br from-blue-600 to-purple-700 h-48 md:h-56">
  <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20 z-10" />
  {/* complex nested structure */}
</div>
```

**Use:**
```tsx
<div className="aspect-[16/9] w-full relative overflow-hidden rounded-xl shadow-md bg-secondary">
  {/* simple clean structure */}
</div>
```

### **Let CSS Variables Do the Work**

The prototype uses:
- `--radius` instead of explicit `rounded-lg`
- `--shadow-md` instead of explicit shadow classes
- `--primary` instead of `green-600`

---

## 📁 Files to Update (Ordered by Priority)

| # | File | Action | Time | Impact |
|---|------|--------|------|--------|
| 1 | `src/index.css` | Replace CSS variables | 5m | 🔥 High |
| 2 | `src/modules/directory/directorycomponents.tsx` | Update BannerCarousel, CategoryGrid | 30m | 🔥 High |
| 3 | `src/modules/directory/screens/DirectoryScreen.tsx` | Simplify layout structure | 30m | 🔥 High |
| 4 | `src/shared/domain.tsx` | Update AppBar/Layout styling | 15m | 🟧 Medium |
| 5 | `src/shared/ui.tsx` | Verify component variants | 30m | 🟧 Medium |
| 6 | `src/modules/directory/screens/ServiceListScreen.tsx` | Match layout | 15m | 🟨 Low |
| 7 | `src/modules/directory/screens/ProviderDetailScreen.tsx` | Match layout | 20m | 🟨 Low |

---

## ⚠️ What NOT to Change

**Keep these as-is (they're already correct for real Convex/Clerk):**

- ❌ Convex query hooks (`useQuery`, `useMutation`)
- ❌ Clerk auth hooks (`useAuth`, `useUser` from Clerk)
- ❌ Backend Convex functions in `convex/` folder
- ❌ API imports (`api.users.getCurrentUser` etc.)
- ❌ Database queries and mutations
- ❌ Auth flow and protected routes

**Only change:**
- ✅ CSS/styling classes
- ✅ Component JSX structure
- ✅ Design token usage
- ✅ Layout and spacing

---

## 🚀 Quick Start Command

```bash
# 1. Backup current work
git add -A && git commit -m "Before design update"

# 2. Start with CSS
code amarapp/src/index.css amarapp/reference/prototype/index.css

# 3. Update BannerCarousel
code amarapp/src/modules/directory/directorycomponents.tsx

# 4. Update DirectoryScreen
code amarapp/src/modules/directory/screens/DirectoryScreen.tsx

# 5. Test
npm run dev
```

---

## 📞 Need Help?

If you get stuck on any step:
1. Check the prototype file side-by-side
2. Look for HTML structure differences
3. Compare Tailwind class usage
4. Check design token usage (CSS variables)