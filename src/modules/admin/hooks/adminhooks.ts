/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
/**
 * MIGRATION CHECKLIST:
 * - [x] Imports use adapters
 */
import * as React from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../../../convex/_generated/api';
import { Doc, Id } from '../../../../convex/_generated/dataModel';
import { useToast, useAppContext } from '../../../shared/providers';
//import { SearchedLocation } from '../../../shared/types'; // Keep only SearchedLocation as it's computed
import { fileToDataUri } from '../../../shared/utils/utils';
import { useCreateOrUpdate, useDelete } from '../../../shared/hooks';

// --- DATA FETCHING HOOKS for Admin Panel ---

export function useAdminUsers(): Doc<"users">[] | undefined {
    return useQuery(api.users.getAllUsersForAdmin, {});
}
export function useAdminListings(): Doc<"adminContacts">[] | undefined {
    return useQuery(api.directory.getAllAdminContacts, {});
}
export function useAdminCategories(): Doc<"serviceCategories">[] | undefined {
    return useQuery(api.serviceCategories.getAll, {});
}
export function useAdminLocations(): SearchedLocation[] | undefined {
    const locations = useQuery(api.locations.getAll, {});
    // Transform basic locations to SearchedLocation format if needed
    // For now, we'll cast since the basic fields are compatible
    return locations as SearchedLocation[] | undefined;
}

// Hooks for populating form dropdowns
// These functions combine multiple queries to provide all data needed for forms in one hook
export function useFormDataForListingForm() {
    const categories = useQuery(api.serviceCategories.getAll, {});
    const locations = useQuery(api.locations.getAll, {});
    
    if (categories === undefined || locations === undefined) {
        return undefined;
    }
    
    return { categories, locations };
}

export function useFormDataForUserEdit() {
    const roles = useQuery(api.roles.getAll, {});
    const locations = useQuery(api.locations.getAll, {});
    
    if (roles === undefined || locations === undefined) {
        return undefined;
    }
    
    return { roles, locations };
}

// --- MUTATION HOOKS for Admin Actions ---

// USER MANAGEMENT
export function useUpdateUserAdmin(onSuccess?: () => void) {
    const updateUserAsAdmin = useMutation(api.users.updateUserAsAdmin);
    const { showToast } = useToast();
    const { t } = useAppContext();
    
    const updateUser = React.useCallback(async (payload: { userId: Id<'users'>, roleId: Id<'roles'>, status: 'active' | 'warned' | 'suspended', locationId?: Id<'locations'> | null }) => {
        try {
            // Convert null to undefined since backend expects Id | undefined
            const { locationId, ...rest } = payload;
            const processedPayload = {
                ...rest,
                locationId: locationId || undefined
            };
            await updateUserAsAdmin(processedPayload);
            showToast(t('admin.toast.updateUserSuccess'), 'success');
            onSuccess?.();
        } catch (error) {
            const message = error instanceof Error ? error.message : t('admin.toast.updateUserError');
            showToast(t(message) || t('admin.toast.updateUserError'), 'error');
        }
    }, [updateUserAsAdmin, onSuccess, showToast, t]);
    
    return { mutate: updateUser, isLoading: false };
}

// LISTING MANAGEMENT
export function useCreateOrUpdateListing(onSuccess?: () => void) {
    const { t } = useAppContext();
    const { save, isLoading } = useCreateOrUpdate(
        api.directory.createAdminContact,
        api.directory.updateAdminContact,
        {
            createSuccess: t('admin.toast.saveListingSuccessCreate'),
            updateSuccess: t('admin.toast.saveListingSuccessUpdate'),
            error: t('admin.toast.saveListingError'),
        }
    );
    
    const saveListing = React.useCallback(async (payload: Partial<Doc<"adminContacts">> & { avatarFile?: File | null, _id?: Id<"adminContacts"> }) => {
        let avatar;
        if (payload.avatarFile) {
            avatar = await fileToDataUri(payload.avatarFile);
        } else if (payload.avatarFile === null) {
            avatar = ''; // Signal to remove
        }

        const { avatarFile, ...data } = payload;
        const listingData = {
            ...data,
            avatar: avatar ?? data.avatar,
        };
        
        const success = await save(listingData);
        if (success) {
            onSuccess?.();
        }
    }, [save, onSuccess]);
    
    return { saveListing, isLoading };
}

export function useDeleteListing(onSuccess?: () => void) {
    const { t } = useAppContext();
    const { del, isLoading } = useDelete(
        api.directory.deleteAdminContact,
        {
            success: t('admin.toast.deleteListingSuccess'),
            error: t('admin.toast.deleteListingError'),
        }
    );

    const deleteListing = React.useCallback(async (listingId: Id<'adminContacts'>) => {
        const success = await del(listingId);
        if (success) {
            onSuccess?.();
        }
    }, [del, onSuccess]);

    return { deleteListing, isLoading };
}

// CATEGORY MANAGEMENT
export function useCreateOrUpdateCategory(onSuccess?: () => void) {
    const { t } = useAppContext();
    const { save, isLoading } = useCreateOrUpdate(
        api.serviceCategories.createCategory,
        api.serviceCategories.updateCategory,
        {
            createSuccess: t('admin.toast.saveCategorySuccessCreate'),
            updateSuccess: t('admin.toast.saveCategorySuccessUpdate'),
            error: t('admin.toast.saveCategoryError'),
        }
    );
    
    const saveCategory = React.useCallback(async (payload: Partial<Doc<"serviceCategories">> & { iconFile?: File | null, _id?: Id<"serviceCategories"> }) => {
        let icon;
        if (payload.iconFile) {
            icon = await fileToDataUri(payload.iconFile);
        } else if (payload.iconFile === null) {
            icon = ''; // Signal to remove
        }

        const { iconFile, ...data } = payload;
        const categoryData = {
            ...data,
            icon: icon ?? data.icon,
        };

        const success = await save(categoryData);
        if (success) {
            onSuccess?.();
        }
    }, [save, onSuccess]);
    
    return { saveCategory, isLoading };
}

export function useDeleteCategory(onSuccess?: () => void) {
    const { t } = useAppContext();
    const { del, isLoading } = useDelete(
        api.serviceCategories.deleteCategory,
        {
            success: t('admin.toast.deleteCategorySuccess'),
            error: t('admin.toast.deleteCategoryError'),
        }
    );

    const deleteCategory = React.useCallback(async (categoryId: Id<'serviceCategories'>) => {
        const success = await del(categoryId);
        if (success) {
            onSuccess?.();
        }
    }, [del, onSuccess]);

    return { deleteCategory, isLoading };
}

// LOCATION MANAGEMENT
export function useCreateOrUpdateLocation(onSuccess?: () => void) {
    const { t } = useAppContext();
    const { save, isLoading } = useCreateOrUpdate(
        api.locations.createLocation,
        api.locations.updateLocation,
        {
            createSuccess: t('admin.toast.saveLocationSuccessCreate'),
            updateSuccess: t('admin.toast.saveLocationSuccessUpdate'),
            error: t('admin.toast.saveLocationError'),
        }
    );

    const saveLocation = React.useCallback(async (payload: Partial<Doc<"locations">> & { _id?: Id<"locations"> }) => {
        const { _id, ...rest } = payload;
        const locationData = {
            ...rest,
            parentId: rest.parentId || null
        };
        const success = await save(locationData);
        if (success) {
            onSuccess?.();
        }
    }, [save, onSuccess]);

    return { saveLocation, isLoading };
}

export function useDeleteLocation(onSuccess?: () => void) {
    const { t } = useAppContext();
    const { del, isLoading } = useDelete(
        api.locations.deleteLocation,
        {
            success: t('admin.toast.deleteLocationSuccess'),
            error: t('admin.toast.deleteLocationError'),
        }
    );
    
    const deleteLocation = React.useCallback(async (locationId: Id<'locations'>) => {
        const success = await del(locationId);
        if (success) {
            onSuccess?.();
        }
    }, [del, onSuccess]);

    return { deleteLocation, isLoading };
}