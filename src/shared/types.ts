/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { Id } from './adapters/convex-adapter';
import * as React from 'react';

// --- DATABASE-ALIGNED TYPES ---

/**
 * Represents a user in the system.
 */
export interface User {
    _id: Id<'users'>;
    name: string;
    phoneNumber: string;
    bio: string;
    profilePicture?: string;
    roleId: Id<'roles'>;
    role?: Role | null;
    onboardingCompleted?: boolean;
    status?: 'active' | 'warned' | 'suspended';
    occupation?: string;
    locationId?: Id<'locations'> | null;
    showInDirectory?: boolean;
    professionalSkill?: string;
    interests?: string[];
    contactPreference?: 'SMS' | 'WhatsApp';
    dateJoined?: number;
    clerkUserId?: string;
    savedProviderIds?: Id<'adminContacts'>[];
    contributionCount?: number;
}

/**
 * Represents a user role, defining their permissions.
 */
export interface Role {
    _id: Id<'roles'>;
    key: string;
    name: string;
    permissions: string[];
    description?: string;
}

/**
 * Represents a geographic location in the hierarchy.
 */
export interface Location {
  _id: Id<'locations'>;
  name: string;
  type: 'country' | 'state' | 'city' | 'area';
  parentId?: Id<'locations'> | null;
}

/**
 * Represents a location with its full path string and IDs for searching.
 */
export interface SearchedLocation extends Location {
    pathString: string;
    pathIds: string[];
}

/**
 * Represents a category for services or listings.
 */
export interface ServiceCategory {
    _id: Id<'serviceCategories'>;
    name: string;
    icon: string;
    isFeatured?: boolean;
    listingCount?: number;
}

/**
 * Represents a listing in the directory, managed by an admin.
 */
export interface AdminLocalContact {
    _id: Id<'adminContacts'>;
    name: string;
    number: string;
    category: string;
    locationId: Id<'locations'>;
    avatar?: string;
    description?: string;
    isVerified?: boolean;
    collectionIds?: Id<'collections'>[];
    is247?: boolean;
    // Legacy fields - to be removed after full migration
    isFeatured?: boolean;
    isLaunchPartner?: boolean;
    rating?: { score: number; count: number };
    reviews?: Review[];
    helpfulCount?: number;
    notHelpfulCount?: number;
    feedbackRecords?: { userId: Id<'users'>; feedback: 'helpful' | 'not_helpful' }[];
    location?: Location;
    averageRating?: number;
    reviewCount?: number;
}

/**
 * Represents a user review for a provider.
 */
export interface Review {
    _id?: string;
    providerId?: Id<'adminContacts'>;
    userId: Id<'users'>;
    rating: number;
    comment?: string;
    text?: string;
    createdAt: number;
    user?: User;
}


// --- UI & MISC TYPES ---

/**
 * Represents a toast notification.
 */
export interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

// --- PROVIDER & CONTEXT TYPES ---

/**
 * Represents the available color themes.
 */
export type Theme = 'dark' | 'light' | 'system';

/**
 * Defines the shape of the main application context.
 */
export interface AppContextType {
  featureFlags: Record<string, boolean>;
  t: (key: string, options?: Record<string, string | number>) => string;
  locationPath: string[];
  setLocationPath: (path: string[]) => void;
}

/**
 * Defines the state for the ThemeProvider.
 */
export interface ThemeProviderState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

/**
 * Defines the shape of the Toast context.
 */
export interface ToastContextType {
  addToast: (message: string, type?: Toast['type']) => void;
}


// --- COMPONENT PROP TYPES ---

// From: App.tsx
export interface ProtectedRouteProps {
    children: React.ReactNode;
    requiredRoles?: Array<'super_admin' | 'manager'>;
}

// From: src/shared/ui.tsx
export type BadgeVariant = 'primary' | 'secondary' | 'destructive' | 'success' | 'warning';
export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: BadgeVariant;
}

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';
export type ButtonSize = 'sm' | 'md' | 'lg';
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    isLoading?: boolean;
}

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    isPressable?: boolean;
}

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';
export interface AvatarProps {
    src?: string | null;
    alt: string;
    fallback: React.ReactNode;
    size?: AvatarSize;
    className?: string;
}

export interface VerifiedBadgeProps {
    size?: number;
}

export interface SwitchProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
}

export interface FloatingLabelInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
}

export interface FloatingLabelTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: string;
}

export type ImageUploadShape = 'circle' | 'square';
export interface ImageUploadProps {
    label: string;
    onFileChange: (file: File | null) => void;
    currentImage: string | null | undefined;
    shape?: ImageUploadShape;
}

export interface BottomSheetProps extends React.PropsWithChildren<object> {
    isOpen: boolean;
    onClose: () => void;
    className?: string;
    fullscreen?: boolean;
}

export interface AlertDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    description: string;
    confirmText: string;
    isLoading: boolean;
}

export interface StarRatingProps {
    rating: number;
    onRatingChange?: (r: number) => void;
    size?: number;
}

export interface EmptyStateProps {
    illustration: React.ReactNode;
    title: string;
    description: string;
    action?: React.ReactNode;
}

export interface Tab {
    label: string;
    content: React.ReactNode;
}
export interface TabsProps {
    tabs: Tab[];
}

// From: src/shared/domain.tsx
export interface AppBarProps {
    title: React.ReactNode;
    leading?: React.ReactNode;
    trailing?: React.ReactNode;
    bottomContent?: React.ReactNode;
    className?: string;
}

export interface LayoutProps {
    children: React.ReactNode;
    appBarProps?: AppBarProps;
    showNavBar?: boolean;
}

export interface NavItemProps {
    to: string;
    icon: React.ElementType;
    label: string;
}

// From: src/shared/components/Search.tsx
export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  onFocus?: () => void;
  onBlur?: () => void;
}

// From: src/shared/skeletons.tsx
export interface IllustrationProps {
  className?: string;
}

export interface AdminListSkeletonProps {
  count?: number;
}

// From: src/modules/admin folder
export interface AdminTab {
    label: string;
    content: React.ReactNode;
    icon: React.ElementType;
}

export interface AdminNavLinkProps {
    tab: AdminTab;
    activeTab: AdminTab;
    onClick: (tab: AdminTab) => void;
}

export interface UserListItemProps {
    user: User;
    onEdit: (user: User) => void;
}

export interface ListingListItemProps {
    listing: AdminLocalContact;
    onEdit: (listing: AdminLocalContact) => void;
    onDelete: (listing: AdminLocalContact) => void;
}

export interface CategoryListItemProps {
    category: ServiceCategory;
    onEdit: (category: ServiceCategory) => void;
    onDelete: (category: ServiceCategory) => void;
}

export interface LocationListItemProps {
    location: SearchedLocation;
    onEdit: (location: SearchedLocation) => void;
    onDelete: (location: SearchedLocation) => void;
}

export interface UserEditFormProps {
    isOpen: boolean;
    onClose: () => void;
    user?: User | null;
}

export interface ListingFormProps {
    isOpen: boolean;
    onClose: () => void;
    listing?: AdminLocalContact | null;
}

export interface CategoryFormProps {
    isOpen: boolean;
    onClose: () => void;
    category?: ServiceCategory | null;
}

export interface LocationFormProps {
    isOpen: boolean;
    onClose: () => void;
    location?: SearchedLocation | null;
    allLocations: SearchedLocation[];
}

// From: src/modules/user/usercomponents.tsx
export interface EditProfileSheetProps {
    user: User;
    isOpen: boolean;
    onClose: () => void;
}

export interface ListItemProps {
    icon: React.ElementType;
    label: string;
    onClick: () => void;
}

export interface ThemeSelectorProps {
    className?: string;
}

export interface SettingsSheetProps {
    isOpen: boolean;
    onClose: () => void;
    user: User;
    role?: Role | null;
}

// From: src/modules/auth/authcomponents.tsx
export interface OtpInputProps {
    length: number;
    value: string;
    onChange: (value: string) => void;
}

// From: src/modules/directory/screens/ProviderDetailScreen.tsx
export interface ReviewSheetProps {
    providerId: Id<'adminContacts'>;
    isOpen: boolean;
    onClose: () => void;
}

export interface ReviewListItemProps {
    review: Review;
}

// From: src/modules/directory/LocationComponents.tsx
export interface LocationSelectorProps {
    onSelect: (path: string[]) => void;
}
