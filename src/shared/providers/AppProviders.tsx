/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
/**
 * MIGRATION CHECKLIST:
 * - [x] Imports use adapters
 */
import React, { createContext, useState, useContext, useEffect } from 'react';
import { featureflags as defaultFeatureFlags } from '../config';
import { mockTranslations } from '../config';
import { Toast, Theme, AppContextType, ThemeProviderState, ToastContextType } from '../types';

// --- Theme Provider ---
const ThemeProviderContext = createContext<ThemeProviderState | undefined>(undefined);

export const ThemeProvider = ({ children, defaultTheme = 'system', storageKey = 'vite-ui-theme' }: React.PropsWithChildren<{ defaultTheme?: Theme, storageKey?: string }>) => {
    const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem(storageKey) as Theme) || defaultTheme);

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');
        if (theme === 'system') {
            const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            root.classList.add(systemTheme);
        } else {
            root.classList.add(theme);
        }
    }, [theme]);

    const value: ThemeProviderState = {
        theme,
        setTheme: (newTheme: Theme) => {
            localStorage.setItem(storageKey, newTheme);
            setTheme(newTheme);
        },
    };

    return (
        <ThemeProviderContext.Provider value={value}>
            {children}
        </ThemeProviderContext.Provider>
    );
};

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// --- Toast Provider ---
const ToastContext = createContext<ToastContextType | undefined>(undefined);
export const ToastStateContext = createContext<Toast[]>([]);

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const addToast = (message: string, type: Toast['type'] = 'info') => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => {
            setToasts(currentToasts => currentToasts.filter(toast => toast.id !== id));
        }, 5000);
    };

    return (
        <ToastContext.Provider value={{ addToast }}>
            <ToastStateContext.Provider value={toasts}>
                {children}
            </ToastStateContext.Provider>
        </ToastContext.Provider>
    );
};

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) throw new Error("useToast must be used within a ToastProvider");
    return { showToast: context.addToast };
};


// --- App Provider ---
const AppContext = createContext<AppContextType | undefined>(undefined);
const LOCATION_STORAGE_KEY = 'civic-app-location-path';


export const AppProvider = ({ children }: { children: React.ReactNode }) => {
    // For MVP, feature flags are managed locally. The backend fetching logic is removed.
    const featureFlags = defaultFeatureFlags;
    
    // Simple translation function
    const t = (key: string, options?: Record<string, string | number>) => {
        let translation = mockTranslations[key] || key;
        if (options) {
            Object.keys(options).forEach(optKey => {
                translation = translation.replace(`{${optKey}}`, String(options[optKey]));
            });
        }
        return translation;
    };
    
    // Location state
    const [locationPath, setLocationPathState] = useState<string[]>(() => {
        try {
            const stored = localStorage.getItem(LOCATION_STORAGE_KEY);
            return stored ? JSON.parse(stored) : ['loc-1', 'loc-2', 'loc-3', 'loc-4']; // Default to Tajganj for pilot
        } catch {
            return ['loc-1', 'loc-2', 'loc-3', 'loc-4']; // Default to Tajganj for pilot
        }
    });

    const setLocationPath = (path: string[]) => {
        setLocationPathState(path);
        localStorage.setItem(LOCATION_STORAGE_KEY, JSON.stringify(path));
    };

    return (
        <AppContext.Provider value={{ featureFlags, t, locationPath, setLocationPath }}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) throw new Error("useAppContext must be used within an AppProvider");
    return context;
};