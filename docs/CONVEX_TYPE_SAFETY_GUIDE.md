# Convex Type Safety Guide: Maintaining Backend Types with Frontend

This guide provides best practices for maintaining type safety between Convex backend and frontend, addressing common issues like naming mismatches, type mismatches, and function name inconsistencies.

## Table of Contents
1. [Introduction](#introduction)
2. [Common Issues](#common-issues)
3. [Best Practices](#best-practices)
4. [Type Safety Patterns](#type-safety-patterns)
5. [Naming Conventions](#naming-conventions)
6. [Testing Strategies](#testing-strategies)
7. [Troubleshooting](#troubleshooting)

## Introduction

Convex provides excellent type safety between backend and frontend through its generated types. However, maintaining consistency requires discipline and proper practices. This guide addresses the most common issues developers face when working with Convex's type system.

## Common Issues

### 1. Schema vs Implementation Mismatches
- Adding fields to schema but not updating all functions that use them
- Using fields in functions that don't exist in the schema
- Duplicate function definitions causing confusion

### 2. Naming Inconsistencies
- Different naming conventions between backend and frontend
- Function names that don't clearly indicate their purpose
- Inconsistent naming across modules

### 3. Type Mismatches
- Using wrong types for function arguments
- Returning incorrect types from queries/mutations
- Not properly handling optional fields

## Best Practices

### 1. Schema-First Development
Always define your schema first, then implement functions:

```typescript
// convex/schema.ts
export default defineSchema({
  users: defineTable({
    name: v.string(),
    email: v.string(),
    createdAt: v.number(),
    isActive: v.optional(v.boolean()), // Optional field
  }),
});
```

### 2. Use Generated Types
Always use the generated types from Convex:

```typescript
// Use generated types
import { Doc, Id } from "../convex/_generated/dataModel";

type User = Doc<"users">;
type UserId = Id<"users">;
```

### 3. Consistent Function Naming
Use a consistent naming convention across all modules:

```typescript
// Good naming patterns
export const create = mutation({...}); // For creating new records
export const update = mutation({...}); // For updating existing records
export const delete = mutation({...}); // For deleting records
export const list = query({...});      // For getting multiple records
export const get = query({...});       // For getting single records
export const search = query({...});    // For searching records
```

### 4. Type-Safe Function Arguments
Always validate function arguments using Convex's value types:

```typescript
export const updateUser = mutation({
  args: {
    id: v.id("users"),
    name: v.optional(v.string()),
    email: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // args is type-safe with known properties
    const updates: Partial<Doc<"users">> = {};
    if (args.name !== undefined) updates.name = args.name;
    if (args.email !== undefined) updates.email = args.email;
    
    await ctx.db.patch(args.id, updates);
 },
});
```

### 5. Frontend Type Safety
Use the generated API with proper typing:

```typescript
import { api } from "../convex/_generated/api";
import { useQuery, useMutation } from "convex/react";

// Type-safe query usage
const user = useQuery(api.users.get, { id: userId });

// Type-safe mutation usage
const updateUser = useMutation(api.users.update);
```

## Type Safety Patterns

### 1. Database-Aligned Types
Use Convex's generated types for database documents:

```typescript
// Use generated types directly
import { Doc, Id } from "../convex/_generated/dataModel";

type User = Doc<"users">;
type UserId = Id<"users">;
```

### 2. Computed Types
Keep computed types that add properties not in the schema in shared types:

```typescript
// shared/types.ts
// SearchedLocation adds pathString and pathIds to the basic Location type
export interface SearchedLocation extends Location {
  pathString: string;
  pathIds: string[];
}
```

### 3. UI-Only Types
Define UI-specific types in shared types:

```typescript
// shared/types.ts
export interface Toast {
  id: number;
  message: string;
  type: "success" | "error" | "info";
}

export type Theme = "dark" | "light" | "system";
```

### When to Use Shared Types vs Generated Types

**Use Generated Types (`convex/_generated/dataModel.d.ts`) for:**
- Database documents that directly match your schema
- IDs for database records
- Any type that exactly matches what's in your Convex schema

**Use Shared Types (`src/shared/types.ts`) for:**
- Computed types that add properties not in the schema (like `SearchedLocation`)
- UI-only types (like `Toast`, `Theme`)
- Extended types that add frontend-specific properties
- Types for frontend components and hooks

**Never duplicate database-aligned types in shared types.** Always import `Doc<T>` and `Id<T>` directly from `convex/_generated/dataModel.d.ts`.
```

### 1. Domain Types
Create domain-specific types that align with your schema:

```typescript
// shared/types.ts
import { Doc, Id } from "./convex/_generated/dataModel";

export type User = Doc<"users">;
export type UserId = Id<"users">;

// Extend with frontend-specific properties if needed
export interface FrontendUser extends User {
  fullName?: string;
  roleLabel?: string;
}
```

### 2. Computed Types
Computed types like `SearchedLocation` that add properties not directly in the database should be kept in shared types:

```typescript
// shared/types.ts
// SearchedLocation adds pathString and pathIds to the basic Location type
export interface SearchedLocation extends Location {
  pathString: string;
  pathIds: string[];
}
```

### 3. Validation Functions
Create helper functions for complex validation:

```typescript
// convex/validation.ts
export function validateUserUpdate(args: {
  name?: string;
  email?: string;
}): asserts args is { name?: string; email?: string } {
  if (args.name && args.name.length < 2) {
    throw new Error("Name must be at least 2 characters");
  }
  if (args.email && !isValidEmail(args.email)) {
    throw new Error("Invalid email format");
  }
}
```

### 3. Error Handling
Use consistent error handling patterns:

```typescript
export const createUser = mutation({
  args: {
    name: v.string(),
    email: v.string(),
  },
  handler: async (ctx, args) => {
    try {
      // Validation
      validateUserInput(args);
      
      // Check for duplicates
      const existingUser = await ctx.db
        .query("users")
        .withIndex("by_email", (q) => q.eq("email", args.email))
        .first();
      
      if (existingUser) {
        throw new Error("User with this email already exists");
      }
      
      return await ctx.db.insert("users", {
        ...args,
        createdAt: Date.now(),
        isActive: true,
      });
    } catch (error) {
      console.error("Error creating user:", error);
      throw error;
    }
  },
});
```

## Naming Conventions

### Backend Functions
- Use PascalCase for file names: `userFunctions.ts`
- Use camelCase for function names: `createUser`, `getUserById`
- Use consistent patterns across modules
- Include module name in complex functions: `userCreate`, `userUpdate`

### Frontend Hooks
- Use `use` prefix for React hooks: `useUser`, `useUsers`
- Use descriptive names: `useCurrentUser`, `useUserById`
- Group related hooks in the same file

### File Organization
```
convex/
├── schema.ts
├── users.ts          // Main user functions
├── businessLogic/
│   └── users.ts      // Business logic for users
├── _generated/
└── types/
    └── index.ts      // Shared types
```

## Testing Strategies

### 1. Schema Validation
Always test that your schema matches your implementation:

```typescript
// Test that required fields are properly handled
test("createUser requires name and email", async () => {
  const db = new ConvexTestDb(schema);
  const mutation = new ActionBuilder(db, "users.create");
  
  await expect(mutation({})).rejects.toThrow(); // Should fail without required fields
});
```

### 2. Type Safety Tests
Create tests that verify type compatibility:

```typescript
// Verify that function return types match expectations
test("getUser returns correct type", async () => {
  const user = await ctx.db.insert("users", {
    name: "Test User",
    email: "test@example.com",
    createdAt: Date.now(),
  });
  
  const result = await getUser(ctx, { id: user });
  expect(result).toMatchObject({
    _id: user,
    name: "Test User",
    email: "test@example.com",
    createdAt: expect.any(Number),
  });
});
```

## Troubleshooting

### Common Error Messages

**"Property does not exist on type"**
- Cause: Schema and implementation are out of sync
- Solution: Update schema to include the missing field or remove reference to non-existent field

**"Argument of type is not assignable to parameter"**
- Cause: Function arguments don't match expected types
- Solution: Check the function definition and ensure argument types match

**"Cannot read property of undefined"**
- Cause: Optional fields not properly handled
- Solution: Always check for undefined before accessing optional properties

### Debugging Steps

1. **Verify Schema**: Ensure your `schema.ts` matches implementation
2. **Regenerate Types**: Run `npx convex dev` to regenerate types
3. **Check Imports**: Ensure you're importing the correct generated types
4. **Validate Arguments**: Verify function arguments match schema definitions
5. **Check Optional Fields**: Handle optional fields properly on both backend and frontend

### Migration Strategy

When updating schema or functions:

1. Update schema first
2. Update backend functions to match new schema
3. Run `npx convex dev` to regenerate types
4. Update frontend code to use new types
5. Test thoroughly before deployment

## Best Practices for Avoiding Type Mismatches

### 1. Schema-First Development
Always define your schema first, then implement functions:
- Update `convex/schema.ts` before adding new fields
- Run `npx convex dev` to regenerate types
- Then implement functions that use the new fields

### 2. Use Generated Types Consistently
Never duplicate what Convex already generates:
- Import `Doc<T>` and `Id<T>` from `convex/_generated/dataModel.d.ts`
- Only define types in shared that add value beyond generated types
- Remove any custom type definitions that duplicate generated types

### 3. Handle Optional Fields Properly
Always check for undefined before accessing optional properties:
```typescript
// Good
if (user.bio) {
  console.log(user.bio);
}

// Better - with default
const bio = user.bio || "No bio available";

// Best - with optional chaining
const bio = user.bio ?? "No bio available";
```

### 4. Validate at Function Boundaries
Use Convex's `v()` types for validation:
```typescript
export const updateUser = mutation({
  args: {
    userId: v.id("users"), // Convex validates this is a valid user ID
    name: v.optional(v.string()), // Convex validates this is a string or undefined
    email: v.optional(v.string()), // Convex validates this is a string or undefined
  },
  handler: async (ctx, args) => {
    // args is now type-safe with validated properties
  },
});
```

## Conclusion

Maintaining type safety between Convex backend and frontend requires discipline and following consistent patterns. By using this guide, you can avoid common pitfalls and ensure a robust, type-safe application architecture.

Remember to:
- Always keep schema and implementation in sync
- Use generated types consistently
- Follow naming conventions
- Handle optional fields properly
- Test type safety regularly