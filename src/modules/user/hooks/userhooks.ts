/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import * as React from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { useToast } from "../../../shared/providers";
import { useClerk } from "@clerk/clerk-react";
import { Id } from "../../../../convex/_generated/dataModel";

export function useUser(userId: string | undefined | null) {
  // Always call hooks unconditionally
  const currentUser = useQuery(api.users.getCurrentUser);
  const otherUserArgs = userId ? { userId: userId as Id<"users"> } : "skip";
  const otherUser = useQuery(api.users.getById, otherUserArgs);

  // Return the appropriate user based on whether userId was provided
  return userId ? otherUser : currentUser;
}

export function useRole(roleId?: string | null) {
  const args = roleId ? { roleId: roleId as Id<"roles"> } : "skip";
  return useQuery(api.roles.getById, args);
}

// --- Profile ---
// Define the proper type for updateProfile mutation arguments
type UpdateProfileArgs = {
  name?: string;
  bio?: string;
  profilePictureId?: string;
  occupation?: string;
  professionalSkill?: string;
  showInDirectory?: boolean;
  phoneNumber?: string;
};

export function useUpdateProfile(onSuccess?: () => void) {
  const updateProfileMutation = useMutation(api.users.updateProfile);
  const { showToast } = useToast();

  const updateProfile = React.useCallback(
    async (payload: UpdateProfileArgs) => {
      try {
        await updateProfileMutation(payload);
        showToast("Profile updated successfully!", "success");
        onSuccess?.();
      } catch (e) {
        console.error("Profile update error:", e);
        showToast("Failed to update profile.", "error");
      }
    },
    [updateProfileMutation, onSuccess, showToast],
  );

  return { mutate: updateProfile, isLoading: false };
}

export function useGenerateUploadUrl() {
  return useMutation(api.users.generateUploadUrl);
}

export function useSignOut() {
  const { signOut: clerkSignOut } = useClerk();

  const signOut = React.useCallback(async () => {
    try {
      await clerkSignOut();
    } catch (err) {
      console.error("Failed to sign out from Clerk", err);
      window.location.href = "/signin";
    }
  }, [clerkSignOut]);

  return { signOut, isSigningOut: false };
}

export function useUpsertUser() {
  const upsertUserMutation = useMutation(api.users.upsertUser);
  const { showToast } = useToast();

  const upsertUser = React.useCallback(
    async (payload: {
      name: string;
      profilePictureId?: string;
      phoneNumber?: string;
    }) => {
      try {
        const userId = await upsertUserMutation(payload);
        showToast("User profile created/updated successfully!", "success");
        return userId;
      } catch (e) {
        console.error("User upsert error:", e);
        showToast("Failed to create/update user profile.", "error");
        throw e;
      }
    },
    [upsertUserMutation, showToast]
  );

  return { mutate: upsertUser };
}
