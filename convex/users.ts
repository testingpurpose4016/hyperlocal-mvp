import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { Id } from "./_generated/dataModel";
import * as userLogic from "./businessLogic/users";

// Query: Get current user profile
export const getCurrentUser = query({
  args: {},
  handler: userLogic.getCurrentUserLogic,
});

export const getById = query({
  args: { userId: v.optional(v.id("users")) },
  handler: userLogic.getByIdLogic,
});

export const getProfilePictureUrl = query({
  args: { storageId: v.id("_storage") },
  handler: userLogic.getProfilePictureUrlLogic,
});

export const generateUploadUrl = mutation(userLogic.generateUploadUrlLogic);

export const upsertUser = mutation({
  args: {
    name: v.string(),
    profilePictureId: v.optional(v.id("_storage")),
    phoneNumber: v.optional(v.string()),
  },
  handler: userLogic.upsertUserLogic,
});

export const updateProfile = mutation({
  args: {
    name: v.optional(v.string()),
    bio: v.optional(v.string()),
    profilePicture: v.optional(v.string()),
    profilePictureId: v.optional(v.string()),
    occupation: v.optional(v.string()),
    professionalSkill: v.optional(v.string()),
    showInDirectory: v.optional(v.boolean()),
    phoneNumber: v.optional(v.string()),
  },
  handler: userLogic.updateProfileLogic,
});

export const getAllUsersForAdmin = query({
  args: {},
  handler: userLogic.getAllUsersForAdminLogic,
});

export const updateUserAsAdmin = mutation({
  args: {
    userId: v.id("users"),
    roleId: v.id("roles"),
    status: v.union(
      v.literal("active"),
      v.literal("warned"),
      v.literal("suspended"),
    ),
    locationId: v.optional(v.id("locations")),
  },
  handler: userLogic.updateUserAsAdminLogic,
});

