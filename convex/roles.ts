import { query } from "./_generated/server";
import { v } from "convex/values";

export const getById = query({
  args: {
    roleId: v.optional(v.id("roles"))
  },
  handler: async (ctx, args) => {
    if (!args.roleId) return null;
    return await ctx.db.get(args.roleId);
  },
});

export const getAll = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("roles").collect();
  },
});