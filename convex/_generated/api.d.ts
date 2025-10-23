/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as businessLogic_directory from "../businessLogic/directory.js";
import type * as businessLogic_locations from "../businessLogic/locations.js";
import type * as businessLogic_serviceCategories from "../businessLogic/serviceCategories.js";
import type * as businessLogic_users from "../businessLogic/users.js";
import type * as directory from "../directory.js";
import type * as locations from "../locations.js";
import type * as roles from "../roles.js";
import type * as serviceCategories from "../serviceCategories.js";
import type * as users from "../users.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

/**
 * A utility for referencing Convex functions in your app's API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
declare const fullApi: ApiFromModules<{
  "businessLogic/directory": typeof businessLogic_directory;
  "businessLogic/locations": typeof businessLogic_locations;
  "businessLogic/serviceCategories": typeof businessLogic_serviceCategories;
  "businessLogic/users": typeof businessLogic_users;
  directory: typeof directory;
  locations: typeof locations;
  roles: typeof roles;
  serviceCategories: typeof serviceCategories;
  users: typeof users;
}>;
declare const fullApiWithMounts: typeof fullApi;

export declare const api: FilterApi<
  typeof fullApiWithMounts,
  FunctionReference<any, "public">
>;
export declare const internal: FilterApi<
  typeof fullApiWithMounts,
  FunctionReference<any, "internal">
>;

export declare const components: {};
