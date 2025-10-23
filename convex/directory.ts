import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import * as directoryLogic from "./businessLogic/directory";

export const getServiceCategories = query({
  args: {},
  handler: directoryLogic.getServiceCategoriesLogic,
});

export const getContactsByCategory = query({
  args: { categoryName: v.optional(v.string()) },
  handler: directoryLogic.getContactsByCategoryLogic,
});

export const getContactsByLocation = query({
  args: {
    locationId: v.id("locations"),
    category: v.optional(v.string()),
  },
  handler: directoryLogic.getContactsByLocationLogic,
});

export const getLocalContactById = query({
  args: { contactId: v.optional(v.id("adminContacts")) },
  handler: directoryLogic.getLocalContactByIdLogic,
});

export const getCommunityTalent = query({
  args: { searchQuery: v.optional(v.string()) },
  handler: directoryLogic.getCommunityTalentLogic,
});

export const getAllAdminContacts = query({
  args: {},
  handler: directoryLogic.getAllAdminContactsLogic,
});

export const getFeaturedServiceCategories = query({
  args: {},
  handler: directoryLogic.getFeaturedServiceCategoriesLogic,
});

export const getDirectoryScreenData = query({
  args: {},
  handler: directoryLogic.getDirectoryScreenDataLogic,
});

export const getAllDirectoryContacts = query({
  args: {},
  handler: directoryLogic.getAllDirectoryContactsLogic,
});

export const getContactById = query({
  args: { contactId: v.optional(v.id("adminContacts")) },
  handler: directoryLogic.getContactByIdLogic,
});

export const searchContacts = query({
  args: {
    query: v.string(),
    locationId: v.optional(v.id("locations")),
  },
  handler: directoryLogic.searchContactsLogic,
});

export const getReviewsByProvider = query({
  args: { providerId: v.id("adminContacts") },
  handler: directoryLogic.getReviewsByProviderLogic,
});

export const addReview = mutation({
  args: {
    listingId: v.id("adminContacts"),
    rating: v.number(),
    comment: v.optional(v.string()),
  },
  handler: directoryLogic.addReviewLogic,
});

export const createAdminContact = mutation({
  args: {
    name: v.string(),
    number: v.string(),
    locationId: v.id("locations"),
    category: v.string(),
    avatar: v.optional(v.string()),
    isVerified: v.optional(v.boolean()),
    description: v.optional(v.string()),
    collectionIds: v.optional(v.array(v.id("collections"))),
    is247: v.optional(v.boolean()),
  },
  handler: directoryLogic.createAdminContactLogic,
});

export const updateAdminContact = mutation({
  args: {
    contactId: v.id("adminContacts"),
    name: v.string(),
    number: v.string(),
    locationId: v.id("locations"),
    category: v.string(),
    avatar: v.optional(v.string()),
    isVerified: v.optional(v.boolean()),
    description: v.optional(v.string()),
    collectionIds: v.optional(v.array(v.id("collections"))),
    is247: v.optional(v.boolean()),
  },
  handler: directoryLogic.updateAdminContactLogic,
});

export const deleteAdminContact = mutation({
  args: {
    contactId: v.id("adminContacts"),
  },
  handler: directoryLogic.deleteAdminContactLogic,
});

export const fixInvalidAvatarUrls = mutation({
  args: {},
  handler: directoryLogic.fixInvalidAvatarUrlsLogic,
});
