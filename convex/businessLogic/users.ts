import { QueryCtx, MutationCtx } from '../_generated/server';
import { Id } from '../_generated/dataModel';

// --- QUERIES ---

export const getCurrentUserLogic = async (ctx: QueryCtx) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) return null;

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .first();

  return user ?? null;
};

export const getByIdLogic = async (ctx: QueryCtx, args: { userId?: Id<"users"> | null }) => {
  if (!args.userId) return null;
  return await ctx.db.get(args.userId);
};

export const getProfilePictureUrlLogic = async (ctx: QueryCtx, args: { storageId: Id<"_storage"> }) => {
  return await ctx.storage.getUrl(args.storageId);
};

export const getAllUsersForAdminLogic = async (ctx: QueryCtx) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Not authenticated");

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .first();

  if (!user) throw new Error("User not found");

  const userRole = await ctx.db.get(user.roleId);
  if (!userRole || userRole.key !== "super_admin") {
    throw new Error("Unauthorized: Only super admins can access all users");
  }

  return await ctx.db.query("users").collect();
};

export const getSavedProvidersLogic = async (ctx: QueryCtx) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) return null;

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .first();

  if (!user || !user.savedProviderIds) return [];

  const providers = await Promise.all(
    user.savedProviderIds.map((id) => ctx.db.get(id)),
  );

  return providers.filter((p) => p !== null);
};

// --- ANALYTICS ---

export const getAnalyticsStatsLogic = async (ctx: QueryCtx) => {
  // Total users
  const totalUsers = await ctx.db.query("users").collect();

  // Total listings (adminContacts)
  const totalListings = await ctx.db.query("adminContacts").collect();

  // Pending submissions (assuming submissions table exists, but for now return 0)
  const pendingSubmissions = 0; // TODO: Implement when submissions are added

  // Most popular category
  const categoryCounts: Record<string, number> = {};
  totalListings.forEach((listing) => {
    categoryCounts[listing.category] =
      (categoryCounts[listing.category] || 0) + 1;
  });

  const mostPopularCategory =
    Object.entries(categoryCounts).sort(([, a], [, b]) => b - a)[0]?.[0] ||
    "N/A";

  return {
    totalUsers: totalUsers.length,
    totalListings: totalListings.length,
    pendingSubmissions,
    mostPopularCategory,
  };
};

export const getTopContributorsLogic = async (ctx: QueryCtx) => {
  const users = await ctx.db.query("users").collect();

  // For now, return users sorted by date joined (newest first)
  // TODO: Add contribution tracking when reviews/ratings are implemented
  return users
    .sort((a, b) => (b.dateJoined || 0) - (a.dateJoined || 0))
    .slice(0, 5)
    .map((user) => ({
      ...user,
      contributionCount: Math.floor(Math.random() * 50) + 1, // Mock data
    }));
};

export const getTopSearchesLogic = async (ctx: QueryCtx) => {
  // TODO: Implement search logging when search is fully implemented
  // For now, return mock data
  return [
    { term: "plumber", count: 45 },
    { term: "electrician", count: 32 },
    { term: "doctor", count: 28 },
    { term: "restaurant", count: 24 },
    { term: "mechanic", count: 19 },
  ];
};

export const getCategoryPerformanceLogic = async (ctx: QueryCtx) => {
  const listings = await ctx.db.query("adminContacts").collect();

  const categoryCounts: Record<string, number> = {};
  listings.forEach((listing) => {
    categoryCounts[listing.category] =
      (categoryCounts[listing.category] || 0) + 1;
  });

  return Object.entries(categoryCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);
};

export const getTopLikedServicesLogic = async (ctx: QueryCtx) => {
  const listings = await ctx.db.query("adminContacts").collect();

  // Group by category and sort within each category
  const categoryGroups: Record<string, typeof listings> = {};
  listings.forEach((listing) => {
    if (!categoryGroups[listing.category]) {
      categoryGroups[listing.category] = [];
    }
    categoryGroups[listing.category].push(listing);
  });

  return Object.entries(categoryGroups)
    .map(([category, services]) => ({
      category,
      topServices: services
        .sort((a, b) => {
          // Calculate average rating from reviews
          const avgRatingA =
            a.reviews && a.reviews.length > 0
              ? a.reviews.reduce((sum, review) => sum + review.rating, 0) /
                a.reviews.length
              : 0;
          const avgRatingB =
            b.reviews && b.reviews.length > 0
              ? b.reviews.reduce((sum, review) => sum + review.rating, 0) /
                b.reviews.length
              : 0;
          return avgRatingB - avgRatingA;
        })
        .slice(0, 3)
        .map((service) => ({
          ...service,
          helpfulCount: Math.floor(Math.random() * 20) + 1, // Mock helpful votes
        })),
    }))
    .slice(0, 3);
};

export const getZeroResultSearchesLogic = async (ctx: QueryCtx) => {
  // TODO: Implement when search logging is added
  // For now, return mock data
  return [
    { term: "quantum physics tutor", count: 3 },
    { term: "unicorn riding lessons", count: 2 },
    { term: "time travel guide", count: 1 },
  ];
};

// --- MUTATIONS ---

export const generateUploadUrlLogic = async (ctx: MutationCtx) => {
  return await ctx.storage.generateUploadUrl();
};

export const upsertUserLogic = async (ctx: MutationCtx, args: {
  name: string;
  profilePictureId?: Id<"_storage"> | null;
  phoneNumber?: string | null;
}) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Not authenticated");

  const existingUser = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .first();

  if (existingUser) {
    await ctx.db.patch(existingUser._id, {
      name: args.name,
      profilePicture: args.profilePictureId || undefined,
      phoneNumber: args.phoneNumber || existingUser.phoneNumber,
    });
    return existingUser._id;
  }

  const defaultRole = await ctx.db
    .query("roles")
    .filter((q) => q.eq(q.field("key"), "community_member"))
    .first();

  if (!defaultRole) throw new Error("Default role not found");

  const userId = await ctx.db.insert("users", {
    name: args.name,
    clerkUserId: identity.subject,
    phoneNumber: args.phoneNumber || identity.phoneNumber || "",
    profilePicture: args.profilePictureId || undefined,
    bio: "New community member",
    dateJoined: Date.now(),
    roleId: defaultRole._id,
    showInDirectory: false,
  });

  return userId;
};

export const updateProfileLogic = async (ctx: MutationCtx, args: {
  name?: string;
  bio?: string;
  profilePicture?: string;
  profilePictureId?: string;
  occupation?: string;
  professionalSkill?: string;
  showInDirectory?: boolean;
  phoneNumber?: string;
}) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Not authenticated");

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .first();

  if (!user) throw new Error("User not found");

  // Handle both profilePicture (URL) and profilePictureId (storage ID)
  const profilePictureValue = args.profilePictureId || args.profilePicture;

  await ctx.db.patch(user._id, {
    name: args.name ?? user.name,
    bio: args.bio ?? user.bio,
    profilePicture: profilePictureValue ?? user.profilePicture,
    occupation: args.occupation ?? user.occupation,
    professionalSkill: args.professionalSkill ?? user.professionalSkill,
    showInDirectory: args.showInDirectory ?? user.showInDirectory,
    phoneNumber: args.phoneNumber ?? user.phoneNumber,
  });

  return { success: true };
};

export const updateUserAsAdminLogic = async (ctx: MutationCtx, args: {
  userId: Id<"users">;
  roleId: Id<"roles">;
  status: "active" | "warned" | "suspended";
  locationId?: Id<"locations"> | null;
}) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Not authenticated");

  const adminUser = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .first();

  if (!adminUser) throw new Error("Admin user not found");

  const adminRole = await ctx.db.get(adminUser.roleId);
  if (!adminRole || adminRole.key !== "super_admin") {
    throw new Error("Unauthorized: Only super admins can update users");
  }

  await ctx.db.patch(args.userId, {
    roleId: args.roleId,
    status: args.status,
    locationId: args.locationId || undefined, // Convert null to undefined
  });

  return { success: true };
};

export const saveProviderLogic = async (ctx: MutationCtx, args: { providerId: Id<"adminContacts"> }) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Not authenticated");

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .first();

  if (!user) throw new Error("User not found");

  // Check if already saved
  const savedProviderIds = user.savedProviderIds || [];
  if (savedProviderIds.includes(args.providerId)) {
    throw new Error("Provider already saved");
  }

  // Add to savedProviderIds array
  await ctx.db.patch(user._id, {
    savedProviderIds: [...savedProviderIds, args.providerId],
  });

  return { success: true };
};

export const unsaveProviderLogic = async (ctx: MutationCtx, args: { providerId: Id<"adminContacts"> }) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Not authenticated");

  const user = await ctx.db
    .query("users")
    .withIndex("by_clerkUserId", (q) => q.eq("clerkUserId", identity.subject))
    .first();

  if (!user) throw new Error("User not found");

  const savedProviderIds = user.savedProviderIds || [];
  if (!savedProviderIds.includes(args.providerId)) {
    throw new Error("Provider not saved");
  }

  // Remove from savedProviderIds array
  await ctx.db.patch(user._id, {
    savedProviderIds: savedProviderIds.filter((id) => id !== args.providerId),
  });

  return { success: true };
};