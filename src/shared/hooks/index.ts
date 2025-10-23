/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
/**
 * MIGRATION CHECKLIST:
 * - [x] Imports use adapters
 */
import * as React from 'react';
import { useAppContext, useToast } from '../providers';
import { useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { Id } from '../../../convex/_generated/dataModel';

const RECENT_SEARCHES_KEY = 'civic-app-recent-searches';
const MAX_RECENT_SEARCHES = 5;

// --- UI & Device Hooks ---

/**
 * Hook to manage recent search history in localStorage.
 */
export function useRecentSearches(): [string[], (term: string) => void] {
    const [searches, setSearches] = React.useState<string[]>(() => {
        try {
            const stored = localStorage.getItem(RECENT_SEARCHES_KEY);
            return stored ? JSON.parse(stored) : [];
        } catch (e) {
            return [];
        }
    });

    const addSearch = React.useCallback((term: string) => {
        const cleanedTerm = term.trim();
        if (!cleanedTerm) return;

        setSearches(prevSearches => {
            // Remove existing instance of the term to move it to the front.
            const filtered = prevSearches.filter(s => s.toLowerCase() !== cleanedTerm.toLowerCase());
            // Add the new term to the beginning.
            const newSearches = [cleanedTerm, ...filtered];
            // Limit to the max number of recent searches.
            const limited = newSearches.slice(0, MAX_RECENT_SEARCHES);
            
            try {
                localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(limited));
            } catch (e) {
                console.error("Failed to save recent searches to localStorage", e);
            }
            return limited;
        });
    }, []);

    return [searches, addSearch];
}


/**
 * A simple hook for debouncing a value.
 */
export function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = React.useState<T>(value);
    React.useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);
        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);
    return debouncedValue;
}

/**
 * Provides a simple interface to the Vibration API.
 */
export function useHaptics() {
    const vibrate = React.useCallback((pattern: VibratePattern = 5) => {
        if (window.navigator && window.navigator.vibrate) {
            window.navigator.vibrate(pattern);
        }
    }, []);
    return { vibrate };
}

/**
 * Hook to access geolocation.
 */
export function useGeolocation() {
    const { t } = useAppContext();
    const [isAvailable, setIsAvailable] = React.useState(false);
    const [isLoading, setIsLoading] = React.useState(true);
    const [error, setError] = React.useState<GeolocationPositionError | null>(null);

    React.useEffect(() => {
        if ('geolocation' in navigator) {
            setIsAvailable(true);
        }
        setIsLoading(false);
    }, []);

    const getLocation = React.useCallback((): Promise<GeolocationPosition> => {
        return new Promise((resolve, reject) => {
            if (!isAvailable) {
                reject(new Error(t('location.error.notAvailable')));
                return;
            }
            setIsLoading(true);
            setError(null);
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setIsLoading(false);
                    resolve(position);
                },
                (err) => {
                setIsLoading(false);
                setError(err);
                reject(new Error(err.message));
                }
            );
        });
    }, [isAvailable, t]);
    
    return { getLocation, isLoading, error, isAvailable };
}

// --- GENERIC CRUD HOOKS ---

/**
 * A generic hook for handling create and update mutations.
 * @param createApi - The Convex mutation function for creation.
 * @param updateApi - The Convex mutation function for updates.
 * @param messages - An object containing success and error messages.
 * @returns An object with a `save` function and a `isLoading` boolean.
 */
export function useCreateOrUpdate(
    createApi: any,
    updateApi: any,
    messages: { createSuccess: string; updateSuccess: string; error: string }
) {
    const { mutate: create, isLoading: isCreating } = useMutation(createApi);
    const { mutate: update, isLoading: isUpdating } = useMutation(updateApi);
    const { showToast } = useToast();

    const save = React.useCallback(async (payload: { _id?: Id<any> } & Record<string, any>) => {
        try {
            const { _id, ...data } = payload;
            if (_id) {
                // The mock server expects 'id' but the real server expects the ID in the first argument
                // This payload structure works for both the mock and the real Convex client.
                await update({ [_id.split('-')[0] + 'Id']: _id, ...data });
                showToast(messages.updateSuccess, 'success');
            } else {
                await create(data);
                showToast(messages.createSuccess, 'success');
            }
            return true;
        } catch (error) {
            const message = error instanceof Error ? error.message : messages.error;
            showToast(message, 'error');
            return false;
        }
    }, [create, update, showToast, messages]);

    return { save, isLoading: isCreating || isUpdating };
}

/**
 * A generic hook for handling delete mutations.
 * @param deleteApi - The Convex mutation function for deletion.
 * @param messages - An object containing success and error messages.
 * @returns An object with a `del` function and a `isLoading` boolean.
 */
export function useDelete(
    deleteApi: any,
    messages: { success: string; error: string }
) {
    const { mutate, isLoading } = useMutation(deleteApi);
    const { showToast } = useToast();

    const del = React.useCallback(async (id: Id<any>) => {
        try {
            // The mock server expects 'id' but the real server expects the ID in the first argument
            // This payload structure works for both the mock and the real Convex client.
            await mutate({ [id.split('-')[0] + 'Id']: id });
            showToast(messages.success, 'success');
            return true;
        } catch (error) {
            const message = error instanceof Error ? error.message : messages.error;
            showToast(message, 'error');
            return false;
        }
    }, [mutate, showToast, messages, deleteApi]);

    return { del, isLoading };
}