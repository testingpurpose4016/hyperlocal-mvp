/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
/**
 * Auth Adapter - Abstraction layer for Clerk migration
 *
 * MIGRATION INSTRUCTIONS:
 * When moving to Clerk:
 * 1. Change imports from mock to Clerk
 * 2. Update useAuth() return structure
 * 3. Components that use this hook stay the same!
 */

// Comment out mock
// import { useAuth as useMockAuth } from '../../../convex/mockAuth';

// Uncomment Clerk
import { useAuth as useClerkAuth, useUser, useClerk } from "@clerk/clerk-react";

// Unified interface
export interface AuthAdapter {
  userId: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signIn: (userId: string) => void;
  signOut: () => Promise<void>;
}

export function useAuth(): AuthAdapter {
  const { userId, isSignedIn, isLoaded } = useClerkAuth();
  const { signOut: clerkSignOut } = useClerk();

  return {
    userId: userId || null,
    isAuthenticated: isSignedIn || false,
    isLoading: !isLoaded,
    signIn: () => {}, // Clerk handles via UI
    signOut: async () => {
      await clerkSignOut();
    },
  };
}
