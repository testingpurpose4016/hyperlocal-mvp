import { QueryCtx, MutationCtx } from '../_generated/server';
import { Id } from '../_generated/dataModel';

export const getAllServiceCategoriesLogic = async (ctx: QueryCtx) => {
  return await ctx.db.query("serviceCategories").collect();
};

export const getFeaturedServiceCategoriesLogic = async (ctx: QueryCtx) => {
  const allCategories = await ctx.db.query("serviceCategories").collect();
  // Return all categories since isFeatured was removed
  return allCategories;
};

export const createCategoryLogic = async (ctx: MutationCtx, args: { name: string; icon: string }) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Not authenticated");

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .first();

  if (!user) throw new Error("User not found");

  const userRole = await ctx.db.get(user.roleId);
  if (!userRole || (userRole.key !== "super_admin" && userRole.key !== "manager")) {
    throw new Error("Unauthorized: Only admins can create categories");
  }

  const categoryId = await ctx.db.insert("serviceCategories", {
    ...args,
  });

  return { success: true, categoryId };
};

export const updateCategoryLogic = async (ctx: MutationCtx, args: { categoryId: Id<"serviceCategories">; name: string; icon: string }) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Not authenticated");

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .first();

  if (!user) throw new Error("User not found");

  const userRole = await ctx.db.get(user.roleId);
  if (!userRole || (userRole.key !== "super_admin" && userRole.key !== "manager")) {
    throw new Error("Unauthorized: Only admins can update categories");
  }

  const { categoryId, ...updates } = args;
  await ctx.db.patch(categoryId, updates);

  return { success: true };
};

export const deleteCategoryLogic = async (ctx: MutationCtx, args: { categoryId: Id<"serviceCategories"> }) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Not authenticated");

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .first();

  if (!user) throw new Error("User not found");

  const userRole = await ctx.db.get(user.roleId);
  if (!userRole || userRole.key !== "super_admin") {
    throw new Error("Unauthorized: Only super admins can delete categories");
  }

  await ctx.db.delete(args.categoryId);

  return { success: true };
};
