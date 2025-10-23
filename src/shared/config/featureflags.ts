/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

// --- IMPORTANT ---
// This file now contains only the DEFAULT FALLBACK values for feature flags.
// The live values are fetched from the backend and managed in the AppProvider.
// This allows for dynamic control of features without deploying new code.
// A new feature flag should be added here AND in `convex/db.ts`.

export const featureflags = {
  // Core App Structure
  showAppBar: true,
  showNavBar: true,

  // Navigation Tabs (MVP Focus)
  showNavHomeTab: false, // OFF for MVP
  showNavDirectoryTab: true, // ON for MVP
  showNavPostTab: false, // OFF for MVP
  showNavProfileTab: true, // ON for MVP
  showNavNotificationsTab: false, // OFF for MVP
  
  // Features (Most are disabled for MVP)
  enableLocationSelection: false, // OFF for single-area pilot launch
  enableSearch: true, // ON for Directory
  enablePullToRefresh: false, // OFF for MVP
  enableThemeSelection: false, // Allows users to choose a theme

  // Admin & Misc
  showAdminPanel: true,
  showDeveloperContact: false, // OFF
  maintenanceMode: false, // System-level flag
  requirePwaInstall: false, // If true, forces users to install PWA to use app
};