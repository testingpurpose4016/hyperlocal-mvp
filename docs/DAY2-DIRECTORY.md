# Day 2: Directory Feature Migration

## 🎯 Goal

Copy the Directory feature from prototype to your clean template. By end of Day 2, you'll have:
- ✅ 6 service categories displayed
- ✅ Click category → See list of contacts
- ✅ Contact cards with call button

---

## 📦 What We're Copying

### **From Prototype:**
1. `convex/directory.ts` → Directory queries
2. Components → CategoryCard, ContactCard
3. Directory screen → Main page

### **Time:** 2-3 hours

---

## Step 1: Copy Directory Convex Functions (15 mins)

### **Create:** `convex/directory.ts`

Copy from `reference/prototype/convex/directory.ts`:

```typescript
import { query } from "./_generated/server";
import { v } from "convex/values";

// Get all service categories
export const getServiceCategories = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("serviceCategories").collect();
  },
});

// Get contacts by category
export const getContactsByCategory = query({
  args: { category: v.string() },
  handler: async (ctx, { category }) => {
    return await ctx.db
      .query("adminContacts")
      .withIndex("by_category", (q) => q.eq("category", category))
      .collect();
  },
});

// Get featured/launch partner contacts
export const getLaunchPartners = query({
  args: {},
  handler: async (ctx) => {
    const allContacts = await ctx.db.query("adminContacts").collect();
    return allContacts.filter(c => c.isLaunchPartner === true);
  },
});

// Get all contacts (for search)
export const getAllContacts = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("adminContacts").collect();
  },
});
```

### **Test Queries:**

```bash
# Open Convex dashboard
npx convex dashboard

# Test in Functions tab:
1. directory:getServiceCategories
   → Should return 6 categories

2. directory:getContactsByCategory
   Args: { "category": "Emergency Services" }
   → Should return 3 contacts (Fire, Police, Ambulance)

3. directory:getLaunchPartners
   → Should return 3 launch partners
```

**Commit:**
```bash
git add convex/directory.ts
git commit -m "feat: Add directory convex queries"
```

---

## Step 2: Create Types File (5 mins)

### **Create:** `src/types.ts`

**Use Convex's auto-generated types (recommended):**

```typescript
// Re-export Convex auto-generated types
export type { Doc, Id } from "../convex/_generated/dataModel";

// Type aliases for convenience (using Convex's Doc type)
import { Doc } from "../convex/_generated/dataModel";

export type ServiceCategory = Doc<"serviceCategories">;
export type AdminLocalContact = Doc<"adminContacts">;
export type User = Doc<"users">;
export type Role = Doc<"roles">;
export type FeatureFlag = Doc<"featureFlags">;
export type UserContact = Doc<"userContacts">;
```

**Why this is better:**
- ✅ Types stay in sync with schema automatically
- ✅ No manual duplication
- ✅ TypeScript catches schema changes
- ✅ Recommended Convex pattern

**Commit:**
```bash
git add src/types.ts
git commit -m "feat: Add TypeScript types for directory"
```

---

## Step 3: Install Lucide Icons (5 mins)

We need icons for the categories:

```bash
npm install lucide-react
```

**Commit:**
```bash
git add package.json package-lock.json
git commit -m "feat: Add lucide-react for icons"
```

---

## Step 4: Create UI Components (30 mins)

### **Create:** `src/components/CategoryCard.tsx`

```typescript
import { ServiceCategory } from "../types";
import * as Icons from "lucide-react";

interface CategoryCardProps {
  category: ServiceCategory;
  onClick: () => void;
}

export function CategoryCard({ category, onClick }: CategoryCardProps) {
  // Map icon name to Lucide icon component
  const IconComponent = (Icons as any)[category.icon] || Icons.Grid;
  
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-200 dark:border-gray-700"
      style={{
        borderTopColor: category.color || '#3b82f6',
        borderTopWidth: '3px'
      }}
    >
      <div
        className="w-12 h-12 rounded-full flex items-center justify-center mb-3"
        style={{
          backgroundColor: category.color ? `${category.color}20` : '#3b82f620'
        }}
      >
        <IconComponent
          size={24}
          style={{ color: category.color || '#3b82f6' }}
        />
      </div>
      <span className="text-sm font-medium text-gray-900 dark:text-white text-center">
        {category.name}
      </span>
    </button>
  );
}
```

### **Create:** `src/components/ContactCard.tsx`

```typescript
import { AdminLocalContact } from "../types";
import { Phone, MapPin, CheckCircle } from "lucide-react";

interface ContactCardProps {
  contact: AdminLocalContact;
}

export function ContactCard({ contact }: ContactCardProps) {
  const handleCall = () => {
    window.location.href = `tel:${contact.number}`;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold flex-shrink-0">
          {contact.name.charAt(0)}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {contact.name}
            </h3>
            {contact.isVerified && (
              <CheckCircle size={16} className="text-blue-500" />
            )}
          </div>

          {contact.description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {contact.description}
            </p>
          )}

          <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 mt-2">
            <MapPin size={14} />
            <span>{contact.area}</span>
          </div>
        </div>

        {/* Call Button */}
        <button
          onClick={handleCall}
          className="w-10 h-10 rounded-full bg-green-500 hover:bg-green-600 flex items-center justify-center text-white transition-colors flex-shrink-0"
          aria-label="Call"
        >
          <Phone size={18} />
        </button>
      </div>
    </div>
  );
}
```

**Commit:**
```bash
git add src/components/
git commit -m "feat: Add CategoryCard and ContactCard components"
```

---

## Step 5: Create Directory Pages (40 mins)

### **Create:** `src/pages/DirectoryPage.tsx`

```typescript
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { CategoryCard } from "../components/CategoryCard";
import { useNavigate } from "react-router-dom";

export function DirectoryPage() {
  const navigate = useNavigate();
  const categories = useQuery(api.directory.getServiceCategories);

  if (!categories) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500">Loading categories...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          Service Directory
        </h1>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map((category) => (
            <CategoryCard
              key={category._id}
              category={category}
              onClick={() => navigate(`/directory/${encodeURIComponent(category.name)}`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
```

### **Create:** `src/pages/CategoryDetailPage.tsx`

```typescript
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { ContactCard } from "../components/ContactCard";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export function CategoryDetailPage() {
  const { categoryName } = useParams<{ categoryName: string }>();
  const navigate = useNavigate();
  
  const decodedCategoryName = decodeURIComponent(categoryName || "");
  const contacts = useQuery(
    api.directory.getContactsByCategory,
    { category: decodedCategoryName }
  );

  if (!contacts) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500">Loading contacts...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center shadow-sm"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {decodedCategoryName}
          </h1>
        </div>

        {/* Contacts */}
        {contacts.length === 0 ? (
          <div className="text-center text-gray-500 py-12">
            No contacts in this category yet.
          </div>
        ) : (
          <div className="space-y-3">
            {contacts.map((contact) => (
              <ContactCard key={contact._id} contact={contact} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
```

**Commit:**
```bash
git add src/pages/
git commit -m "feat: Add Directory and CategoryDetail pages"
```

---

## Step 6: Add React Router (15 mins)

Install React Router:

```bash
npm install react-router-dom
```

### **Update:** `src/App.tsx`

```typescript
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { DirectoryPage } from "./pages/DirectoryPage";
import { CategoryDetailPage } from "./pages/CategoryDetailPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/directory" replace />} />
        <Route path="/directory" element={<DirectoryPage />} />
        <Route path="/directory/:categoryName" element={<CategoryDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}
```

**Commit:**
```bash
git add src/App.tsx package.json package-lock.json
git commit -m "feat: Add React Router and directory routing"
```

---

## Step 7: Test Everything (20 mins)

### **Start Dev Server:**

```bash
# Terminal 1: Convex
npm run dev:backend

# Terminal 2: Frontend
npm run dev:frontend
```

### **Test Checklist:**

1. **Directory Page**
   - ✅ See 6 category cards
   - ✅ Each has icon and color
   - ✅ Hover shows shadow effect

2. **Click Category**
   - ✅ Navigate to contact list
   - ✅ URL changes to `/directory/Emergency%20Services`
   - ✅ See contacts for that category

3. **Contact Cards**
   - ✅ Show name, description, area
   - ✅ Verified badge shows for verified contacts
   - ✅ Click phone button → Opens dialer

4. **Back Button**
   - ✅ Click back arrow → Return to directory
   - ✅ Categories still visible

5. **Test All Categories**
   - ✅ Emergency Services → 3 contacts
   - ✅ Healthcare → 3 contacts
   - ✅ Education → 3 contacts
   - ✅ Local Business → 4 contacts
   - ✅ Government → 3 contacts
   - ✅ Home Services → 3 contacts

---

## ✅ Day 2 Success Criteria

When all these work, Day 2 is complete:

- ✅ Directory page shows 6 categories
- ✅ Click category navigates to contact list
- ✅ Contact list shows all contacts for category
- ✅ Call button opens phone dialer
- ✅ Back button returns to directory
- ✅ No console errors
- ✅ Responsive on mobile and desktop

---

## 🚨 Troubleshooting

### **Categories not showing**
- Check Convex dev is running
- Check seed was run (see TESTING-GUIDE.md)
- Check browser console for errors

### **Icons not displaying**
- Make sure lucide-react is installed
- Check icon names match Lucide icon names
- Fallback to Grid icon if not found

### **Routing not working**
- Make sure react-router-dom is installed
- Check BrowserRouter wraps Routes
- Check paths match exactly

### **Call button not working**
- Check phone number format in seed data
- Test on mobile device (desktop may not have dialer)

---

## 📝 Final Commit

When everything works:

```bash
git add -A
git commit -m "feat: Complete Day 2 - Directory feature working

- Added directory convex queries
- Added CategoryCard and ContactCard components
- Added Directory and CategoryDetail pages
- Added React Router routing
- Tested all 6 categories and 19 contacts
- Call buttons work on mobile

Day 2 Complete ✅"
```

---

## 🎯 What's Next

When Day 2 is complete, you have:
- ✅ Working directory with 6 categories
- ✅ 19 contacts across all categories
- ✅ Call functionality
- ✅ Basic navigation

**Next:** Day 3 - Add search and filters
**Then:** Day 4 - Profile feature

---

**Start with Step 1 now! Create `convex/directory.ts` and test the queries in the dashboard.**
