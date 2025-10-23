import { QueryCtx, MutationCtx } from '../_generated/server';
import { Id } from '../_generated/dataModel';

// --- QUERIES ---

export const getRootLocationsLogic = async (ctx: QueryCtx) => {
  return await ctx.db
    .query("locations")
    .filter(q => q.eq(q.field("parentId"), undefined))
    .collect();
};

export const getChildLocationsLogic = async (ctx: QueryCtx, args: { parentId: Id<"locations"> }) => {
  return await ctx.db
    .query("locations")
    .withIndex("by_parent", q => q.eq("parentId", args.parentId))
    .collect();
};

export const getAllLogic = async (ctx: QueryCtx) => {
  return await ctx.db.query("locations").collect();
};

export const getByIdLogic = async (ctx: QueryCtx, args: { locationId?: Id<"locations"> | null }) => {
  if (!args.locationId) return null;
  return await ctx.db.get(args.locationId);
};

export const searchLogic = async (ctx: QueryCtx, args: { query?: string | null }) => {
  if (!args.query) return [];
  const lowerCaseQuery = args.query.toLowerCase();
  
  // Fetch all locations and filter on the server
  const allLocations = await ctx.db.query("locations").collect();
  const results = allLocations.filter((loc) =>
    loc.name.toLowerCase().includes(lowerCaseQuery)
  );
  return results;
};

export const getLocationPathLogic = async (ctx: QueryCtx, args: { locationId?: Id<"locations"> | null }) => {
  if (!args.locationId) return [];
  
  const path = [];
  let current = await ctx.db.get(args.locationId);
  
  while (current) {
    path.unshift(current);
    if (current.parentId) {
      current = await ctx.db.get(current.parentId);
    } else {
      break;
    }
  }
  
  return path;
};

// --- MUTATIONS ---

export const createLocationLogic = async (ctx: MutationCtx, args: {
  name: string;
  type: "country" | "state" | "city" | "area";
  parentId?: Id<"locations"> | null;
}) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Not authenticated");

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .first();
  
  if (!user) throw new Error("User not found");
  
  const userRole = await ctx.db.get(user.roleId);
  if (!userRole || userRole.key !== "super_admin") {
    throw new Error("Unauthorized: Only super admins can create locations");
  }

  const locationId = await ctx.db.insert("locations", {
    ...args,
  });
  
  return { success: true, locationId };
};

export const updateLocationLogic = async (ctx: MutationCtx, args: {
  locationId: Id<"locations">;
  name: string;
  type: "country" | "state" | "city" | "area";
  parentId?: Id<"locations"> | null;
}) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Not authenticated");

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .first();
  
  if (!user) throw new Error("User not found");
  
  const userRole = await ctx.db.get(user.roleId);
  if (!userRole || userRole.key !== "super_admin") {
    throw new Error("Unauthorized: Only super admins can update locations");
  }

  const { locationId, ...updates } = args;
  await ctx.db.patch(locationId, updates);
  
  return { success: true };
};

export const deleteLocationLogic = async (ctx: MutationCtx, args: { locationId: Id<"locations"> }) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Not authenticated");

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .first();
  
  if (!user) throw new Error("User not found");
  
  const userRole = await ctx.db.get(user.roleId);
  if (!userRole || userRole.key !== "super_admin") {
    throw new Error("Unauthorized: Only super admins can delete locations");
  }

  // Check if this location has children
  const childLocations = await ctx.db
    .query("locations")
    .withIndex("by_parent", (q) => q.eq("parentId", args.locationId))
    .collect();
  
  if (childLocations.length > 0) {
    throw new Error("Cannot delete location with child locations");
  }

  await ctx.db.delete(args.locationId);
  
  return { success: true };
};