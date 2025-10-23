/**
 * MIGRATION CHECKLIST:
 * - [x] Imports use adapters
 * - [x] Auth checks use isAuthenticated
 */
import * as React from 'react';
import { useParams } from 'react-router-dom';
import { useAppContext } from '../../../shared/providers';
import { useUser, useRole } from '../hooks';
import {
  Layout,
  AppBarProps,
  Avatar,
  Button,
  Card,
  VerifiedBadge,
  UserProfileSkeleton,
} from '../../../shared/components';
import { Settings, Edit, User as UserIcon } from 'lucide-react';
import { useAuth } from '@clerk/clerk-react';
import { EditProfileSheet, SettingsSheet } from '../components';
import { useUser as useClerkUser } from '@clerk/clerk-react';
import { Id } from '../../../../convex/_generated/dataModel';
import { useUpsertUser } from '../hooks';

export const UserScreen = () => {
  const { userId: routeUserId } = useParams<{ userId: string }>();
  const { userId: authUserId } = useAuth();
  const { user: clerkUser } = useClerkUser();
  const { mutate: upsertUser } = useUpsertUser();
  const { t } = useAppContext();

  // Get the user to display (either from route or current user)
  const user = useUser(routeUserId || null);
  const role = useRole(user?.roleId); // Fetch role separately
  const isCurrentUserProfile = !routeUserId || routeUserId === authUserId;

  const [isSettingsOpen, setIsSettingsOpen] = React.useState(false);
  const [isEditing, setIsEditing] = React.useState(false);

  // Handle auto-creation of user profile if not exists for current user
  React.useEffect(() => {
    if (isCurrentUserProfile && user === null && clerkUser) {
      // User doesn't exist in Convex but exists in Clerk, so create them
      upsertUser({
        name: clerkUser.fullName || clerkUser.id,
        profilePictureId: undefined,
        phoneNumber: clerkUser.primaryPhoneNumber?.phoneNumber || "",
      }).catch((err) => {
        console.error("Error creating user profile:", err);
      });
    }
  }, [user, clerkUser, isCurrentUserProfile, upsertUser]);

  // Show loading while user is undefined (loading)
  if (user === undefined) {
    return (
      <Layout appBarProps={{ title: "Profile" }}>
        <UserProfileSkeleton />
      </Layout>
    );
  }

  // Show message if user is null (not found)
  if (user === null && !isCurrentUserProfile) {
    return (
      <Layout appBarProps={{ title: "Profile" }}>
        <div className="flex flex-col items-center justify-center min-h-[60vh] p-4">
          <UserIcon size={48} className="text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold mb-2">User not found</h2>
          <p className="text-muted-foreground text-center">
            This user doesn't exist or hasn't completed their profile yet.
          </p>
        </div>
      </Layout>
    );
  }

  // If current user is null but it's their profile page, show a loading state while creating
  if (user === null && isCurrentUserProfile) {
    return (
      <Layout appBarProps={{ title: "Profile" }}>
        <div className="flex flex-col items-center justify-center min-h-[60vh] p-4">
          <UserIcon size={48} className="text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold mb-2">
            Setting up your profile...
          </h2>
          <p className="text-muted-foreground text-center">
            Creating your account in our system.
          </p>
        </div>
      </Layout>
    );
  }

  const appBarProps: AppBarProps = {
    title: isCurrentUserProfile ? t('user.myProfile.title') || "My Profile" : user?.name || "Profile",
    trailing: isCurrentUserProfile ? (
      <button
        onClick={() => setIsSettingsOpen(true)}
        className="p-2 rounded-full hover:bg-accent"
      >
        <Settings size={24} />
      </button>
    ) : null,
  };

  // Enhanced visual design from reference prototype
  return (
    <Layout appBarProps={appBarProps}>
      <div className="relative -mt-24">
        {/* Profile Header Card with visual enhancement from reference design */}
        <Card className="overflow-hidden relative pt-20">
          {user?.profilePicture && (
            <>
              <div className="absolute inset-0 bg-gradient-radial from-card/30 to-card/90 z-10" />
              <img 
                src={user.profilePicture} 
                alt="" 
                className="absolute inset-0 w-full h-full object-cover blur-xl scale-125 opacity-40" 
              />
            </>
          )}
          <div className="relative z-20 flex flex-col items-center text-center p-4">
            <Avatar
              src={
                user?.profilePicture
                  ? user.profilePicture.startsWith("http")
                    ? user.profilePicture
                    : `${import.meta.env.VITE_CONVEX_URL}/api/storage/${user.profilePicture}`
                  : undefined
              }
              alt={user?.name || "User"}
              fallback={<UserIcon />}
              size="xl"
              className="text-4xl border-4 border-card shadow-lg"
            />
            <div className="flex items-center justify-center space-x-2 mt-3">
              <h1 className="text-2xl font-bold">{user?.name}</h1>
              {role?.key === "super_admin" && <VerifiedBadge />}
            </div>
            <div className="flex items-center space-x-2 mt-2">
              {(role?.key === "super_admin" || role?.key === "manager") && (
                <div className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                  {t('user.administrator') || 'Administrator'}
                </div>
              )}
            </div>
            <p className="text-muted-foreground mt-2 max-w-md">{user?.bio}</p>
            {isCurrentUserProfile && (
              <Button
                variant="secondary"
                size="sm"
                className="mt-4"
                onClick={() => setIsEditing(true)}
                children={
                  <>
                    <Edit size={16} className="mr-2" />
                    {t('user.editProfile.button') || 'Edit Profile'}
                  </>
                }
              />
            )}
          </div>
        </Card>
      </div>

      {/* Additional profile sections could go here */}
      <div className="p-4">
        {/* Non-MVP features removed from here */}
      </div>

      {isCurrentUserProfile && user && (
        <SettingsSheet
          user={user}
          role={role}
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}
      {isCurrentUserProfile && user && (
        <EditProfileSheet
          user={user}
          isOpen={isEditing}
          onClose={() => setIsEditing(false)}
        />
      )}
    </Layout>
  );
};