import { QueryCtx, MutationCtx } from '../_generated/server';
import { Id } from '../_generated/dataModel';
import { AdminLocalContact } from '../../src/shared/types';

// --- HELPERS ---

// The AdminLocalContact type doesn't include reviews directly
// Reviews are stored separately and linked via providerId
// This function would need to fetch reviews separately if needed
const addRatingData = (contact: AdminLocalContact) => {
  // AdminLocalContact doesn't have reviews property, only averageRating and reviewCount
  // These are calculated fields that should be computed separately
  return {
    ...contact,
    avgRating: contact.averageRating || 0,
    reviewCount: contact.reviewCount || 0
  };
};

// --- QUERIES ---

export const getServiceCategoriesLogic = async (ctx: QueryCtx) => {
  return await ctx.db.query("serviceCategories").collect();
};

export const getFeaturedServiceCategoriesLogic = async (ctx: QueryCtx) => {
  // Get all service categories
  const allCategories = await ctx.db.query("serviceCategories").collect();
  
  // For now, return all categories - in the future this could return only featured ones
  // based on a 'featured' field or similar
  return allCategories;
};

export const getContactsByCategoryLogic = async (ctx: QueryCtx, args: { categoryName?: string | null }) => {
  if (!args.categoryName) {
    return { featured: [], regular: [] };
  }

  const categoryName = args.categoryName;

  const contacts = await ctx.db
    .query("adminContacts")
    .withIndex("by_category", (q) => q.eq("category", categoryName))
    .collect();

  contacts.sort((a, b) => a.name.localeCompare(b.name));

  // Find contacts that belong to the 'featured' collection
  const featuredCollection = await ctx.db
    .query("collections")
    .withIndex("by_key", (q) => q.eq("key", "featured"))
    .first();

  if (featuredCollection) {
    // Find adminContacts that have this collection in their collectionIds array
    const allAdminContacts = await ctx.db.query("adminContacts").collect();
    const featuredContacts = allAdminContacts.filter(contact =>
      contact.collectionIds && contact.collectionIds.includes(featuredCollection._id)
    );

    const featuredContactIds = new Set(featuredContacts.map(c => c._id));
    const featured = contacts.filter(c => featuredContactIds.has(c._id));
    const regular = contacts.filter(c => !featuredContactIds.has(c._id));
    return { featured, regular };
  } else {
    // If no featured collection exists, return all contacts as regular
    return { featured: [], regular: contacts };
  }
};

export const getContactsByLocationLogic = async (ctx: QueryCtx, args: { locationId: Id<"locations">, category?: string | null }) => {
  const queryChain = ctx.db
    .query("adminContacts")
    .withIndex("by_location", q => q.eq("locationId", args.locationId));

  const contacts = await queryChain.collect();

  if (args.category) {
    return contacts.filter(c => c.category === args.category);
  }

  return contacts;
};

export const getLocalContactByIdLogic = async (ctx: QueryCtx, args: { contactId?: Id<"adminContacts"> | null }) => {
  if (!args.contactId) return null;
  return await ctx.db.get(args.contactId);
};

export const getCommunityTalentLogic = async (ctx: QueryCtx, args: { searchQuery?: string | null }) => {
  const users = await ctx.db.query("users").collect();

  let results = users.filter(u =>
    u.showInDirectory && u.professionalSkill
  );

  if (args.searchQuery && args.searchQuery.trim()) {
    const query = args.searchQuery.toLowerCase();
    results = results.filter(u =>
      u.name.toLowerCase().includes(query) ||
      u.professionalSkill?.toLowerCase().includes(query)
    );
  }

  return results;
};

export const getAllAdminContactsLogic = async (ctx: QueryCtx) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Not authenticated");

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .first();

  if (!user) throw new Error("User not found");

  const userRole = await ctx.db.get(user.roleId);
  if (!userRole || userRole.key !== "super_admin") {
    throw new Error("Unauthorized: Only super admins can access all contacts");
  }

  return await ctx.db.query("adminContacts").order('desc').collect();
};

export const getAllDirectoryContactsLogic = async (ctx: QueryCtx) => {
  return await ctx.db.query("adminContacts").collect();
};

// --- MUTATIONS ---

type ListingPayload = {
  name: string;
  number: string;
  locationId: Id<"locations">;
  category: string;
  avatar?: string;
  isVerified?: boolean;
  description?: string;
  collectionIds?: Id<"collections">[];
  is247?: boolean;
};

export const createAdminContactLogic = async (ctx: MutationCtx, args: ListingPayload) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Not authenticated");

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .first();

  if (!user) throw new Error("User not found");

  const userRole = await ctx.db.get(user.roleId);
  if (!userRole || (userRole.key !== "super_admin" && userRole.key !== "manager")) {
    throw new Error("Unauthorized: Only admins can create contacts");
  }

  const contactId = await ctx.db.insert("adminContacts", { ...args });
  return { success: true, contactId };
};

export const updateAdminContactLogic = async (ctx: MutationCtx, args: { contactId: Id<"adminContacts"> } & ListingPayload) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Not authenticated");

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .first();

  if (!user) throw new Error("User not found");

  const userRole = await ctx.db.get(user.roleId);
  if (!userRole || (userRole.key !== "super_admin" && userRole.key !== "manager")) {
    throw new Error("Unauthorized: Only admins can update contacts");
  }

  const { contactId, ...updates } = args;
  await ctx.db.patch(contactId, updates);
  return { success: true };
};

export const deleteAdminContactLogic = async (ctx: MutationCtx, args: { contactId: Id<"adminContacts"> }) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Not authenticated");

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .first();

  if (!user) throw new Error("User not found");

  const userRole = await ctx.db.get(user.roleId);
  if (!userRole || userRole.key !== "super_admin") {
    throw new Error("Unauthorized: Only super admins can delete contacts");
  }

  await ctx.db.delete(args.contactId);
  return { success: true };
};

export const fixInvalidAvatarUrlsLogic = async (ctx: MutationCtx) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Not authenticated");

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .first();

  if (!user) throw new Error("User not found");

  const userRole = await ctx.db.get(user.roleId);
  if (!userRole || userRole.key !== "super_admin") {
    throw new Error("Unauthorized: Only super admins can fix avatar URLs");
  }

  const contacts = await ctx.db.query("adminContacts").collect();
  let updatedCount = 0;

  for (const contact of contacts) {
    if (contact.avatar && contact.avatar.includes('unsplash') &&
        (contact.avatar.includes('photo-160089196459') || contact.avatar.includes('photo-157609116050'))) {
      await ctx.db.patch(contact._id, {
        avatar: `https://via.placeholder.com/100x100/4f46e5/white?text=${contact.name.charAt(0)}`
      });
      updatedCount++;
    }
  }
return { success: true, updatedCount };
};

// Additional functions moved from directory.ts
export const getDirectoryScreenDataLogic = async (ctx: QueryCtx) => {
const categories = await getServiceCategoriesLogic(ctx);
return { categories };
};

export const getContactByIdLogic = async (ctx: QueryCtx, args: { contactId?: Id<"adminContacts"> | null }) => {
  if (!args.contactId) {
    return null;
  }
  return await ctx.db.get(args.contactId);
};

export const searchContactsLogic = async (ctx: QueryCtx, args: { query: string, locationId?: Id<"locations"> | null }) => {
let contacts = await ctx.db.query("adminContacts").collect();

// Filter by search query
const searchLower = args.query.toLowerCase();
contacts = contacts.filter(
  (c) =>
    c.name.toLowerCase().includes(searchLower) ||
    c.category.toLowerCase().includes(searchLower) ||
    c.description?.toLowerCase().includes(searchLower),
);

// Filter by location if provided
if (args.locationId) {
  contacts = contacts.filter((c) => c.locationId === args.locationId);
}

const featured = contacts.filter((c) => c.isVerified);
const regular = contacts.filter((c) => !c.isVerified);

return { featured, regular };
};

export const getReviewsByProviderLogic = async (ctx: QueryCtx, args: { providerId: Id<"adminContacts"> }) => {
  const provider = await ctx.db.get(args.providerId);
  if (!provider) throw new Error("Provider not found");
  
  // Return the reviews array or empty array if none exist
  return provider.reviews || [];
};

export const addReviewLogic = async (ctx: MutationCtx, args: { listingId: Id<"adminContacts">, rating: number, comment?: string }) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Not authenticated");
  
  // Validate rating
  if (args.rating < 1 || args.rating > 5) {
    throw new Error("Rating must be between 1 and 5");
  }
  
  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .first();
  
  if (!user) throw new Error("User not found");
  
  const provider = await ctx.db.get(args.listingId);
  if (!provider) throw new Error("Provider not found");
  
  // Create the review object
  const review = {
    _id: undefined, // Will be assigned by Convex
    userId: user._id,
    rating: args.rating,
    comment: args.comment,
    text: args.comment, // Allow both comment and text for backward compatibility
    createdAt: Date.now(),
  };
  
  // Add the review to the provider's reviews array
  const currentReviews = provider.reviews || [];
  const updatedReviews = [...currentReviews, review];
  
  // Update the provider document
  await ctx.db.patch(args.listingId, {
    reviews: updatedReviews,
  });
  
  // Update the provider's rating statistics
  const totalRating = updatedReviews.reduce((sum, r) => sum + r.rating, 0);
  const averageRating = totalRating / updatedReviews.length;
  
  // Update the rating field (which has score and count properties)
  await ctx.db.patch(args.listingId, {
    rating: {
      score: averageRating,
      count: updatedReviews.length,
    },
  });
  
  return { success: true };
};
