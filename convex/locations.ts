import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import * as locationLogic from "./businessLogic/locations";

// Get root locations (countries)
export const getRootLocations = query({
  args: {},
  handler: locationLogic.getRootLocationsLogic,
});

// Get children of a location
export const getChildLocations = query({
  args: { parentId: v.id("locations") },
  handler: locationLogic.getChildLocationsLogic,
});

// Get all locations
export const getAll = query({
  args: {},
  handler: locationLogic.getAllLogic,
});

// Get location by ID
export const getById = query({
  args: { locationId: v.optional(v.id("locations")) },
  handler: locationLogic.getByIdLogic,
});

// Search locations
export const search = query({
  args: { query: v.optional(v.string()) },
  handler: locationLogic.searchLogic,
});

// Get full location path (for breadcrumbs)
export const getLocationPath = query({
  args: { locationId: v.optional(v.id("locations")) },
  handler: locationLogic.getLocationPathLogic,
});

export const createLocation = mutation({
  args: {
    name: v.string(),
    type: v.union(
      v.literal('country'),
      v.literal('state'),
      v.literal('city'),
      v.literal('area')
    ),
    parentId: v.optional(v.id("locations")),
  },
  handler: locationLogic.createLocationLogic,
});

export const updateLocation = mutation({
  args: {
    locationId: v.id("locations"),
    name: v.string(),
    type: v.union(
      v.literal('country'),
      v.literal('state'),
      v.literal('city'),
      v.literal('area')
    ),
    parentId: v.optional(v.id("locations")),
  },
  handler: locationLogic.updateLocationLogic,
});

export const deleteLocation = mutation({
  args: {
    locationId: v.id("locations"),
  },
  handler: locationLogic.deleteLocationLogic,
});