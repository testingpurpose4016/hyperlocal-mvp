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
import { useAppContext, useToast } from '../../../shared/providers';
import { useDebounce } from '../../../shared/hooks';
import { SearchedLocation } from '../../../shared/types'; // Only keep SearchedLocation as it's computed

// --- QUERIES ---

/**
 * Fetches contacts by category name.
 * @param category The category to filter by (URL decoded).
 * @returns An object with featured and regular contacts, or undefined if loading.
 */
export function useContactsByCategory(category: string | undefined): { featured: Doc<"adminContacts">[], regular: Doc<"adminContacts">[] } | null | undefined {
    return useQuery(api.directory.getContactsByCategory, category ? { categoryName: decodeURIComponent(category) } : "skip");
}

/**
 * Fetches a single contact's details by their ID.
 * @param contactId The ID of the contact to fetch.
 * @returns The contact object, null if not found, or undefined if loading.
 */
export function useContactById(contactId: string | undefined): Doc<"adminContacts"> | null | undefined {
    // Only call the query when contactId is provided
    const result = useQuery(
        api.directory.getContactById,
        contactId ? { contactId: contactId as Id<'adminContacts'> } : "skip"
    );

    return result;
}

/**
 * Fetches the primary data for the main directory screen, including categories.
 * This hook is now simplified to only fetch network data, with offline caching removed.
 * @returns An object containing categories and a loading state.
 */
export function useDirectoryData() {
    const data: { categories: Doc<"serviceCategories">[] } | undefined = useQuery(api.directory.getDirectoryScreenData, {});
    
    return {
        categories: data?.categories,
        isLoading: data === undefined,
    };
}

export function useAllLocations(): SearchedLocation[] | undefined {
    const locations = useQuery(api.locations.getAll, {});
    // Transform basic locations to SearchedLocation format if needed
    // For now, we'll cast since the basic fields are compatible
    return locations as SearchedLocation[] | undefined;
}

export function useLocationSearch(query: string): SearchedLocation[] | undefined {
    const debouncedQuery = useDebounce(query, 300);
    const locations = useQuery(api.locations.search, debouncedQuery ? { query: debouncedQuery } : "skip");
    // Transform basic locations to SearchedLocation format if needed
    // For now, we'll cast since the basic fields are compatible
    return locations as SearchedLocation[] | undefined;
}

/**
 * A dedicated hook for the search screen that combines searching with logging.
 * @param query The search term.
 * @returns A list of contacts matching the search query, or null if no query is active.
 */
export function useContactSearch(query: string): { featured: Doc<"adminContacts">[], regular: Doc<"adminContacts">[] } | null | undefined {
    const debouncedQuery = useDebounce(query, 300);

    const results: { featured: Doc<"adminContacts">[], regular: Doc<"adminContacts">[] } | null | undefined = useQuery(
        api.directory.searchContacts,
        debouncedQuery ? { query: debouncedQuery } : "skip"
    );

    return results;
}

export function useReviewsByProvider(providerId: string | undefined): Doc<"adminContacts">["reviews"] | null | undefined {
    // Only call the query when providerId is provided
    const contact = useQuery(
        api.directory.getContactById,
        providerId ? { contactId: providerId as Id<'adminContacts'> } : "skip"
    );

    // Explicitly handle loading state
    if (contact === undefined) {
        // This means either still loading OR no providerId was provided
        return providerId ? undefined : null; // undefined if loading, null if no providerId
    }

    // Handle contact not found or no reviews
    if (contact === null) {
        return null; // Contact not found
    }

    return contact.reviews || []; // Return reviews or empty array
}


// --- MUTATIONS ---

export function useAddReview(onSuccess?: () => void) {
    const addReviewMutation = useMutation(api.directory.addReview);
    const { showToast } = useToast();
    const { t } = useAppContext();

    const addReview = React.useCallback(async (payload: { providerId: Id<'adminContacts'>, rating: number, comment?: string }) => {
        if (payload.rating < 1 || payload.rating > 5) {
            showToast(t('provider.reviews.error.noRating'), 'error');
            return;
        }
        try {
            // Only send the fields that the backend expects
            await addReviewMutation({ 
                listingId: payload.providerId,
                rating: payload.rating,
                comment: payload.comment
            });
            showToast(t('provider.reviews.toast.success'), 'success');
            onSuccess?.();
        } catch (error) {
            const message = error instanceof Error ? error.message : t('provider.reviews.toast.error');
            showToast(t(message) || t('provider.reviews.toast.error'), 'error');
        }
    }, [addReviewMutation, onSuccess, showToast, t]);

    return { addReview, isAddingReview: false }; // Convex mutations don't provide isLoading directly
}