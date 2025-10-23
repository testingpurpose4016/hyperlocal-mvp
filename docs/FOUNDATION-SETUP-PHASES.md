# 🏗️ Systematic Foundation Setup - Phase by Phase

## 📊 Prototype Analysis

**Current state of clean-mvp-prototype:**
- ✅ 7 database tables
- ✅ ~1241 lines of Convex code
- ✅ Still uses mock Convex (has `server.ts`, `db.ts`, `react.ts`)
- ✅ 13 convex files total
- ⚠️ **Not real Convex yet** - needs conversion

**New features added:**
- Locations system (hierarchical: country → state → city → area)
- Banners table (for promotional content)
- More structured schema

---

## 🎯 Build Order: Phase by Phase

### **Phase 0: Prerequisites (Do This First)**

**Before copying anything:**

1. ✅ **Verify your current foundation is solid:**

```bash
cd /home/rafi/Documents/projects/amarapp

# Check what you have
ls -la src/shared/
ls -la convex/

# Test current setup
npm run dev:backend  # Should start Convex
npm run dev:frontend # Should start Vite
```

2. ✅ **Backup current working state:**

```bash
git add -A
git commit -m "checkpoint: Before integrating new prototype features"
git branch backup-$(date +%Y%m%d)
```

---

### **Phase 1: Foundation Schema (Day 1 - 30 mins)**

**Goal:** Get database tables ready

#### **1.1 Update Schema**

**File:** `convex/schema.ts`

**What to copy from prototype:**
- ✅ `locations` table (new!)
- ✅ `banners` table (new!)
- ✅ Updated `users` table (has locationId now)
- ✅ Updated `adminContacts` table (has locationId, reviews)

**Copy:**
```bash
# View prototype schema
cat reference/prototype/convex/schema.ts

# Copy the STRUCTURE (not the imports - those are for mock)
# Manually add tables to your schema.ts
```

**Key changes:**
- Add `locationId` to users and adminContacts
- Add locations table with hierarchy
- Add banners table
- Add reviews array to adminContacts

#### **1.2 Test Schema**

```bash
npx convex dev
# Should compile without errors
# Check dashboard - tables created
```

**Success criteria:**
- ✅ 7 tables exist in Convex dashboard
- ✅ No schema errors
- ✅ convex dev starts successfully

---

### **Phase 2: Foundation Data (Day 1 - 30 mins)**

**Goal:** Seed essential data

#### **2.1 Update Seed File**

**What to seed:**
1. ✅ Roles (3 roles)
2. ✅ Locations (country → state → city → area hierarchy)
3. ✅ Service categories (6 categories)
4. ✅ Feature flags (all flags)
5. ⏳ Admin contacts (with locations)
6. ⏳ Banners (optional)

**Copy seed structure from:**
```bash
cat reference/prototype/convex/db.ts
# Look for MOCK_LOCATIONS, MOCK_CATEGORIES, etc.
# Copy data structure to your seed.ts
```

#### **2.2 Test Seed**

```bash
# In Convex dashboard
# Run: seed:seedDatabase

# Verify data
# Check each table has rows
```

**Success criteria:**
- ✅ 3 roles created
- ✅ Location hierarchy created (e.g., Bangladesh → Dhaka → Gulshan)
- ✅ 6 categories with icons
- ✅ 24 feature flags
- ✅ 19+ contacts linked to locations

---

### **Phase 3: Foundation Queries (Day 1-2 - 1 hour)**

**Goal:** Basic data fetching works

#### **3.1 Core Queries to Implement**

**File:** `convex/locations.ts` (NEW)

```typescript
import { query } from "./_generated/server";
import { v } from "convex/values";

// Get root locations (countries)
export const getRootLocations = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("locations")
      .filter(q => q.eq(q.field("parentId"), undefined))
      .collect();
  },
});

// Get children of a location
export const getChildLocations = query({
  args: { parentId: v.id("locations") },
  handler: async (ctx, { parentId }) => {
    return await ctx.db
      .query("locations")
      .withIndex("by_parent", q => q.eq("parentId", parentId))
      .collect();
  },
});

// Get full location path (for breadcrumbs)
export const getLocationPath = query({
  args: { locationId: v.optional(v.id("locations")) },
  handler: async (ctx, { locationId }) => {
    if (!locationId) return [];
    
    const path = [];
    let current = await ctx.db.get(locationId);
    
    while (current) {
      path.unshift(current);
      if (current.parentId) {
        current = await ctx.db.get(current.parentId);
      } else {
        break;
      }
    }
    
    return path;
  },
});
```

#### **3.2 Update Directory Queries**

**File:** `convex/directory.ts`

**Add location filtering:**
```typescript
// Get contacts by category AND location
export const getContactsByLocation = query({
  args: { 
    locationId: v.id("locations"),
    category: v.optional(v.string())
  },
  handler: async (ctx, { locationId, category }) => {
    let query = ctx.db
      .query("adminContacts")
      .withIndex("by_location", q => q.eq("locationId", locationId));
    
    const contacts = await query.collect();
    
    if (category) {
      return contacts.filter(c => c.category === category);
    }
    
    return contacts;
  },
});
```

#### **3.3 Test Queries**

```bash
# In Convex dashboard, test:
# locations:getRootLocations
# locations:getChildLocations (with parentId)
# directory:getContactsByLocation (with locationId)
```

**Success criteria:**
- ✅ Can fetch root locations
- ✅ Can fetch child locations
- ✅ Can fetch contacts by location
- ✅ Can get location path

---

### **Phase 4: Foundation UI (Day 2 - 1-2 hours)**

**Goal:** Basic UI components work

#### **4.1 Copy Essential UI Components**

**Already have (from earlier):**
- ✅ Theme provider
- ✅ Toast provider
- ✅ Basic UI components (Button, Card, etc.)
- ✅ AppBar, NavigationMenu

**Need to add:**
- ⏳ Location selector component
- ⏳ Banner component

**Don't copy yet (Phase 5+):**
- ❌ Search components
- ❌ Complex filters
- ❌ Admin components

#### **4.2 Create Location Selector**

**File:** `src/components/LocationSelector.tsx`

```typescript
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { Doc } from '../../convex/_generated/dataModel';

export function LocationSelector({ 
  onSelect 
}: { 
  onSelect: (location: Doc<"locations">) => void 
}) {
  const [currentLocation, setCurrentLocation] = useState<Doc<"locations"> | null>(null);
  
  // Get children of current location (or roots if none selected)
  const locations = useQuery(
    currentLocation 
      ? api.locations.getChildLocations 
      : api.locations.getRootLocations,
    currentLocation ? { parentId: currentLocation._id } : {}
  );
  
  // Get breadcrumb path
  const path = useQuery(
    api.locations.getLocationPath,
    currentLocation ? { locationId: currentLocation._id } : { locationId: undefined }
  );
  
  return (
    <div>
      {/* Breadcrumbs */}
      {path && path.length > 0 && (
        <div className="flex gap-2">
          {path.map(loc => (
            <button key={loc._id} onClick={() => setCurrentLocation(loc)}>
              {loc.name}
            </button>
          ))}
        </div>
      )}
      
      {/* Location options */}
      <div className="grid grid-cols-2 gap-2">
        {locations?.map(loc => (
          <button
            key={loc._id}
            onClick={() => {
              if (loc.type === 'area') {
                onSelect(loc); // Final selection
              } else {
                setCurrentLocation(loc); // Drill down
              }
            }}
          >
            {loc.name} ({loc.type})
          </button>
        ))}
      </div>
    </div>
  );
}
```

#### **4.3 Test UI**

```bash
npm run dev

# Test:
# - Location selector shows countries
# - Click country → Shows states
# - Click state → Shows cities
# - Click city → Shows areas
```

**Success criteria:**
- ✅ Location hierarchy navigation works
- ✅ Breadcrumbs show current path
- ✅ Can select final location

---

### **Phase 5: Integration (Day 2-3 - 2 hours)**

**Goal:** Directory + Locations work together

#### **5.1 Update Directory Screen**

**Add location selector:**
```typescript
// In DirectoryScreen.tsx
const [selectedLocation, setSelectedLocation] = useState<Doc<"locations"> | null>(null);

const contacts = useQuery(
  api.directory.getContactsByLocation,
  selectedLocation ? { locationId: selectedLocation._id } : "skip"
);
```

#### **5.2 Test Integration**

```bash
npm run dev

# Test flow:
# 1. Select Bangladesh
# 2. Select Dhaka
# 3. Select Gulshan
# 4. See contacts in Gulshan only
```

**Success criteria:**
- ✅ Location selector works
- ✅ Contacts filter by location
- ✅ Changing location updates results
- ✅ No errors in console

---

## 📋 Summary: What to Build in What Order

| Phase | What | Time | Priority |
|-------|------|------|----------|
| **Phase 0** | Backup & Prerequisites | 10 mins | 🔴 Critical |
| **Phase 1** | Schema (7 tables) | 30 mins | 🔴 Critical |
| **Phase 2** | Seed data | 30 mins | 🔴 Critical |
| **Phase 3** | Location queries | 1 hour | 🟠 Important |
| **Phase 4** | Location UI | 1-2 hours | 🟠 Important |
| **Phase 5** | Directory + Locations | 2 hours | 🟡 Medium |

**Total: ~5-6 hours for complete foundation**

---

## 🎯 After Foundation Complete

**You'll have:**
- ✅ 7-table database schema
- ✅ Hierarchical locations (country → state → city → area)
- ✅ Location-aware directory
- ✅ All base features working

**Then you can add:**
- Banners (Phase 6)
- Search (Phase 7)
- Profile enhancements (Phase 8)
- Admin features (Phase 9)

---

## 🚫 What NOT to Copy Yet

**Don't copy these until foundation is done:**
- ❌ Mock Convex files (`server.ts`, `db.ts`, `react.ts`)
- ❌ Admin features
- ❌ Complex search
- ❌ Posts/Comments (if they exist)
- ❌ Notifications

---

## ✅ Next Immediate Steps

**Right now, do this:**

1. **Review your current state** (5 mins)
2. **Phase 1: Update schema** (30 mins)
3. **Phase 2: Update seed** (30 mins)
4. **Test in dashboard** (10 mins)
5. **Report back!**

---

**Start with Phase 1 now. Want me to guide you through updating the schema?**
