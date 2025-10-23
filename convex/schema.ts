import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // 1. users table
  users: defineTable({
    name: v.string(),
    phoneNumber: v.string(),
    profilePicture: v.optional(v.string()),
    bio: v.string(),
    roleId: v.id("roles"),
    onboardingCompleted: v.optional(v.boolean()),
    status: v.optional(
      v.union(v.literal("active"), v.literal("warned"), v.literal("suspended")),
    ),
    occupation: v.optional(v.string()),
    locationId: v.optional(v.id("locations")),
    showInDirectory: v.optional(v.boolean()),
    professionalSkill: v.optional(v.string()),
    interests: v.optional(v.array(v.string())),
    contactPreference: v.optional(v.union(v.literal("SMS"), v.literal("WhatsApp"))),
    dateJoined: v.optional(v.number()),
    clerkUserId: v.optional(v.string()),
    savedProviderIds: v.optional(v.array(v.id("adminContacts"))),
  })
    .index("by_phone", ["phoneNumber"])
    .index("by_clerkUserId", ["clerkUserId"]),

  // 2. roles table
  roles: defineTable({
  name: v.string(),
  key: v.string(),
  permissions: v.array(v.string()),
    description: v.optional(v.string()),
  }),

  // 3. collections table
  collections: defineTable({
    key: v.string(), // "featured", "most_reviewed", etc.
    title: v.string(),
    description: v.optional(v.string()),
    order: v.number(),
    isVisible: v.boolean(),
    type: v.union(v.literal("manual"), v.literal("dynamic")),
  })
    .index("by_key", ["key"])
    .index("by_order", ["order"]),

  // 4. adminContacts table
  adminContacts: defineTable({
    name: v.string(),
    number: v.string(),
    category: v.string(),
    locationId: v.id("locations"),
    avatar: v.optional(v.string()),
    description: v.optional(v.string()),
    isVerified: v.optional(v.boolean()),
    collectionIds: v.optional(v.array(v.id("collections"))),
    is247: v.optional(v.boolean()),
    // Legacy fields - to be removed after full migration
    isFeatured: v.optional(v.boolean()),
    isLaunchPartner: v.optional(v.boolean()),
    rating: v.optional(v.object({ score: v.number(), count: v.number() })),
    reviews: v.optional(
      v.array(
        v.object({
          _id: v.optional(v.string()),
          userId: v.id("users"),
          rating: v.number(),
          comment: v.optional(v.string()),
          text: v.optional(v.string()), // Allow both comment and text
          createdAt: v.number(),
        }),
      ),
    ),
    helpfulCount: v.optional(v.number()),
    notHelpfulCount: v.optional(v.number()),
    feedbackRecords: v.optional(
      v.array(
        v.object({
          userId: v.id("users"),
          feedback: v.union(v.literal("helpful"), v.literal("not_helpful")),
        }),
      ),
    ),
  })
    .index("by_category", ["category"])
    .index("by_location", ["locationId"]),

  // 6. serviceCategories table
  serviceCategories: defineTable({
    name: v.string(),
    icon: v.string(), // Can be a Lucide icon name or a Base64 string for uploaded icons
    isFeatured: v.optional(v.boolean()),
  }),

  // 7. locations table
  locations: defineTable({
    name: v.string(),
    type: v.union(
      v.literal("country"),
      v.literal("state"),
      v.literal("city"),
      v.literal("area"),
    ),
    parentId: v.optional(v.union(v.id("locations"), v.null())),
  }).index("by_parent", ["parentId"]),

  // 8. banners table
  banners: defineTable({
    image: v.string(), // URL or Base64
    link: v.optional(v.string()),
    title: v.optional(v.string()), // For accessibility
    order: v.optional(v.number()),
    isActive: v.boolean(),
  }),

  // 9. submissions table
  submissions: defineTable({
    type: v.union(v.literal("new_listing"), v.literal("report")),
    status: v.union(
      v.literal("pending"),
      v.literal("approved"),
      v.literal("rejected"),
    ),
    payload: v.any(), // Store form data for new listings or report details
    listingId: v.optional(v.id("adminContacts")), // Link to listing for reports
    resolvedBy: v.optional(v.id("users")),
    submittedBy: v.optional(v.id("users")),
  }),

  // 10. searchQueries table
  searchQueries: defineTable({
    query: v.string(),
    locationPath: v.optional(v.array(v.string())),
    resultsCount: v.number(),
    timestamp: v.number(),
  }),

  // 11. featureFlags table
  featureFlags: defineTable({
    key: v.string(),
    value: v.boolean(),
    description: v.optional(v.string()),
  }).index("by_key", ["key"]),
});
