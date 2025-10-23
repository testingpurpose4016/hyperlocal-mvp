/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
/**
 * UserSync Component
 *
 * Automatically syncs Clerk authenticated users to Convex database.
 * This component should be rendered once at the app root level.
 *
 * When a user signs in with Clerk, this component will:
 * 1. Detect that they're authenticated
 * 2. Check if they exist in Convex
 * 3. Create/update their user record in Convex
 */

import * as React from "react";
import { useUser } from "@clerk/clerk-react";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";

export const UserSync: React.FC = () => {
  const { user, isLoaded } = useUser();
  const upsertUser = useMutation(api.users.upsertUser);
  const [hasSynced, setHasSynced] = React.useState(false);

  React.useEffect(() => {
    // Only sync once when user is loaded and authenticated
    if (!isLoaded || !user || hasSynced) return;

    const syncUser = async () => {
      try {
        await upsertUser({
          name: user.fullName || user.username || "Unknown User",
          phoneNumber: user.primaryPhoneNumber?.phoneNumber,
          profilePictureId: undefined,
        });
        setHasSynced(true);
        console.log("User synced to Convex successfully");
      } catch (error) {
        console.error("Failed to sync user to Convex:", error);
        // Reset hasSynced so we can retry on next render
        setHasSynced(false);
      }
    };

    syncUser();
  }, [user, isLoaded, hasSynced, upsertUser]);

  // This component doesn't render anything
  return null;
};
