# Best Practices for Convex Type Safety

This document outlines the best practices for maintaining type safety between Convex backend and frontend, leveraging the auto-generated types effectively.

## Table of Contents
1. [Understanding Convex Generated Types](#understanding-convex-generated-types)
2. [Proper Usage of Generated Types](#proper-usage-of-generated-types)
3. [Common Pitfalls and How to Avoid Them](#common-pitfalls-and-how-to-avoid-them)
4. [Schema Management Best Practices](#schema-management-best-practices)
5. [Frontend Integration Patterns](#frontend-integration-patterns)
6. [Debugging Type Issues](#debugging-type-issues)

## Understanding Convex Generated Types

Convex automatically generates types from your schema definition in `convex/schema.ts`. These types are available in:

- `convex/_generated/dataModel.d.ts` - Contains `Doc<T>` and `Id<T>` types
- `convex/_generated/api.d.ts` - Contains API reference types
- `convex/_generated/server.d.ts` - Contains server-side types

### Key Generated Types

```typescript
// From convex/_generated/dataModel.d.ts
import { Doc, Id } from "convex/server";

// Doc<"users"> gives you the type for a user document
type User = Doc<"users">;

// Id<"users"> gives you the type for a user ID
type UserId = Id<"users">;
```

## Proper Usage of Generated Types

### Backend Functions

```typescript
// convex/users.ts
import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { Doc, Id } from "./_generated/dataModel";

// Use generated types for parameters and return values
export const getUserById = query({
  args: {
    userId: v.id("users"), // Use v.id() for ID validation
  },
  handler: async (ctx, args): Promise<Doc<"users"> | null> => {
    return await ctx.db.get(args.userId);
  },
});

export const updateUser = mutation({
  args: {
    userId: v.id("users"),
    name: v.optional(v.string()), // Use optional for partial updates
    email: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const updates: Partial<Doc<"users">> = {};
    if (args.name !== undefined) updates.name = args.name;
    if (args.email !== undefined) updates.email = args.email;
    
    await ctx.db.patch(args.userId, updates);
    return { success: true };
  },
});
```

### Frontend Usage

```typescript
// src/modules/user/hooks/userhooks.ts
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Doc, Id } from "../../../convex/_generated/dataModel";

export function useUser(userId: Id<"users">) {
  return useQuery(api.users.getUserById, { userId });
}

export function useUpdateUser() {
  return useMutation(api.users.updateUser);
}
```

## Common Pitfalls and How to Avoid Them

### 1. Schema vs Implementation Mismatches

**Problem**: Adding fields to schema but not updating all functions that use the documents.

**Solution**: Always update functions when schema changes:

```typescript
// BEFORE: Schema has new field, but function doesn't handle it
export const createUser = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    // Missing new 'status' field
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("users", {
      ...args,
      // Missing default for new 'status' field
    });
  },
});

// AFTER: Properly handling the new field
export const createUser = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    status: v.optional(v.union(
      v.literal("active"),
      v.literal("pending"),
      v.literal("suspended")
    )),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("users", {
      ...args,
      status: args.status || "pending", // Provide default
    });
  },
});
```

### 2. Incorrect ID Usage

**Problem**: Using wrong ID types or mixing IDs between tables.

**Solution**: Always validate ID types at function boundaries:

```typescript
// Use specific ID types to catch errors at compile time
export const getUserByRoleId = query({
  args: {
    roleId: v.id("roles"), // Convex will validate this is a role ID
  },
  handler: async (ctx, args) => {
    // This would be a type error if you tried to use args.roleId 
    // as a user ID anywhere
    const users = await ctx.db
      .query("users")
      .withIndex("by_roleId", (q) => q.eq("roleId", args.roleId))
      .collect();
    
    return users;
 },
});
```

### 3. Optional Field Handling

**Problem**: Not properly handling optional fields leading to runtime errors.

**Solution**: Always check for undefined before accessing optional fields:

```typescript
// Safe optional field handling
export const processUser = (user: Doc<"users">) => {
  // Always check optional fields
 if (user.bio) {
    console.log(`Bio: ${user.bio}`);
  }
  
  // Or provide defaults
  const bio = user.bio || "No bio available";
  
  // For arrays, check for existence before accessing
  const interests = user.interests || [];
  const interestCount = interests.length;
  
  return { bio, interestCount };
};
```

### 4. Type Narrowing in Complex Queries

**Problem**: Complex conditional logic with union types.

**Solution**: Use proper type narrowing:

```typescript
// Instead of this:
if (user.status === "active" || user.status === "pending") {
  // Both are active states
}

// Be more explicit with type narrowing:
function isActiveStatus(status: string): status is "active" | "pending" {
  return status === "active" || status === "pending";
}

if (isActiveStatus(user.status)) {
  // TypeScript knows user.status is "active" | "pending" here
}
```

## Schema Management Best Practices

### 1. Version Schema Changes

When adding new fields, consider backward compatibility:

```typescript
// For new required fields, provide defaults
users: defineTable({
  name: v.string(),
  email: v.string(),
  // New field with default
  status: v.optional(v.union(
    v.literal("active"),
    v.literal("pending"),
    v.literal("suspended")
  )), // Optional initially, can be required later
}),
```

### 2. Use Indexes Properly

```typescript
// Define indexes in schema for efficient queries
users: defineTable({
  name: v.string(),
  email: v.string(),
  createdAt: v.number(),
})
  .index("by_email", ["email"])           // For exact email lookups
  .index("by_created_at", ["createdAt"])  // For date-based queries
  .index("by_status_created", ["status", "createdAt"]), // For compound queries
```

### 3. Handle Schema Evolution

For existing data when adding fields:

```typescript
// Migration function to handle existing data
export const migrateUserData = mutation({
  args: {},
  handler: async (ctx) => {
    const allUsers = await ctx.db.query("users").collect();
    
    for (const user of allUsers) {
      // Update users that don't have new required field
      if (user.status === undefined) {
        await ctx.db.patch(user._id, {
          status: "active", // Provide appropriate default
        });
      }
    }
    
    return { migrated: allUsers.length };
  },
});
```

## Frontend Integration Patterns

### 1. Type-Safe Hooks

```typescript
// src/shared/hooks/useTypedQuery.ts
import { useQuery as useConvexQuery, useMutation as useConvexMutation } from "convex/react";
import type { GenericId } from "convex/values";
import type { Doc } from "../../convex/_generated/dataModel";

export function useQuery<TableName extends string>(
  queryFunc: any,
  args?: any
): Doc<TableName> | null | undefined {
  return useConvexQuery(queryFunc, args);
}

export function useListQuery<TableName extends string>(
  queryFunc: any,
  args?: any
): Doc<TableName>[] | undefined {
  return useConvexQuery(queryFunc, args);
}
```

### 2. Form Validation with Generated Types

```typescript
// Use generated types to validate form data
interface UserFormData {
  name: string;
  email: string;
  status?: "active" | "pending" | "suspended";
}

function validateUserFormData(data: unknown): data is UserFormData {
  if (!data || typeof data !== 'object') return false;
  
  const d = data as UserFormData;
  return typeof d.name === 'string' && 
         typeof d.email === 'string' &&
         (!d.status || ["active", "pending", "suspended"].includes(d.status));
}
```

### 3. Error Handling

```typescript
// Proper error handling with type safety
export const useSafeUserUpdate = () => {
  const [lastError, setLastError] = useState<string | null>(null);
  
  const updateUser = useMutation(api.users.updateUser);
  
  const safeUpdate = useCallback(async (args: {
    userId: Id<"users">;
    name?: string;
    email?: string;
  }) => {
    try {
      setLastError(null);
      const result = await updateUser(args);
      return result;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      setLastError(message);
      throw error;
    }
  }, [updateUser]);
  
  return { updateUser: safeUpdate, lastError };
};
```

## Debugging Type Issues

### 1. Check Generated Types

If you encounter type errors, verify that types are regenerated:

```bash
npx convex dev
# This regenerates all types
```

### 2. Verify Schema and Implementation Match

```typescript
// If you get type errors, check that your schema matches implementation
// Schema: users table has 'status' field
// Implementation: Make sure all functions that access users handle 'status'
```

### 3. Use Type Assertions Carefully

```typescript
// Instead of unsafe type assertions
const user = result as Doc<"users">; // Avoid this

// Use type guards
function isUser(obj: any): obj is Doc<"users"> {
  return obj && 
         typeof obj === 'object' && 
         typeof obj._id === 'string' && 
         obj._id.startsWith('user_') &&
         typeof obj.name === 'string';
}

if (isUser(result)) {
  // TypeScript knows result is Doc<"users"> here
  const user = result;
}
```

## Computed Types

Computed types like `SearchedLocation` that add properties not directly in the database should be kept in shared types:

```typescript
// shared/types.ts
// SearchedLocation adds pathString and pathIds to the basic Location type
export interface SearchedLocation extends Location {
  pathString: string;
  pathIds: string[];
}
```

The key distinction is:
- **Database-aligned types**: Use Convex's generated `Doc<T>` and `Id<T>` types
- **Computed types**: Keep in shared types when they add properties not in the schema
- **UI-only types**: Keep in shared types when they're only used for frontend presentation

## Conclusion

The key to maintaining type safety with Convex is understanding that the generated types are your single source of truth for database-aligned types. Always:

1. Keep your schema as the source of truth
2. Use generated types consistently for database documents
3. Handle optional fields properly
4. Validate at function boundaries
5. Regenerate types when schema changes
6. Use proper type narrowing techniques
7. Only define types in shared that add value beyond generated types

By following these practices, you can leverage Convex's type safety system effectively without creating duplicate or conflicting types.
</content>
</file>
</file>