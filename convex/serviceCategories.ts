import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import * as serviceCategoriesLogic from "./businessLogic/serviceCategories";

export const getAll = query({
  args: {},
  handler: serviceCategoriesLogic.getAllServiceCategoriesLogic,
});

export const getFeatured = query({
  args: {},
  handler: serviceCategoriesLogic.getFeaturedServiceCategoriesLogic,
});

export const createCategory = mutation({
  args: {
    name: v.string(),
    icon: v.string(),
  },
  handler: serviceCategoriesLogic.createCategoryLogic,
});

export const updateCategory = mutation({
  args: {
    categoryId: v.id("serviceCategories"),
    name: v.string(),
    icon: v.string(),
  },
  handler: serviceCategoriesLogic.updateCategoryLogic,
});

export const deleteCategory = mutation({
  args: {
    categoryId: v.id("serviceCategories"),
  },
  handler: serviceCategoriesLogic.deleteCategoryLogic,
});
