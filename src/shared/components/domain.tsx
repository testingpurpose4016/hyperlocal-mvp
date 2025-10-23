/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import * as React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Compass, PlusSquare, Bell, User } from 'lucide-react';
import { cn } from './ui';
import { useAppContext } from '../providers';
// FIX: The original `export type ... from` only re-exported types without importing them
// for local use. The statements below now correctly import the types and then re-export them.
import type { AppBarProps, LayoutProps, NavItemProps } from '../types';
export type { AppBarProps, LayoutProps, NavItemProps };

// --- AppBar ---
export const AppBar: React.FC<AppBarProps> = ({ title, leading, trailing, bottomContent, className }) => {
    return (
        <header 
            className={cn(
                "fixed top-0 left-0 right-0 z-20 bg-card/80 backdrop-blur-lg border-b border-border",
                className
            )}
            style={{ paddingTop: `env(safe-area-inset-top)` } as React.CSSProperties}
        >
            <div className="px-4">
                <div className="flex items-center justify-between h-16">
                    <div className="flex-1 min-w-0">{leading}</div>
                    <div className="font-semibold truncate text-lg">{title}</div>
                    <div className="flex-1 min-w-0 flex justify-end">{trailing}</div>
                </div>
                {bottomContent && <div className="pb-3">{bottomContent}</div>}
            </div>
        </header>
    );
};

// --- NavBar ---
const NavItem: React.FC<NavItemProps> = ({ to, icon: Icon, label }) => {
    const location = useLocation();
    const isActive = location.pathname === to;
    return (
        <NavLink 
            to={to} 
            className={cn(
                "flex-1 flex flex-col items-center justify-center space-y-1 text-muted-foreground hover:text-primary transition-colors",
                isActive && "text-primary"
            )}
        >
            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-xs font-medium">{label}</span>
        </NavLink>
    );
};

export const NavBar = () => {
    const { featureFlags } = useAppContext();
    const navItems = [
        featureFlags.showNavHomeTab && { to: '/', icon: Home, label: 'Home' },
        featureFlags.showNavDirectoryTab && { to: '/', icon: Compass, label: 'Directory' },
        featureFlags.showNavPostTab && { to: '/post', icon: PlusSquare, label: 'Post' },
        featureFlags.showNavNotificationsTab && { to: '/notifications', icon: Bell, label: 'Alerts' },
        featureFlags.showNavProfileTab && { to: '/profile', icon: User, label: 'Profile' },
    // FIX: The type predicate `(item): item is NavItemProps` was causing a type error because the inferred type of `item.icon` was more specific than `React.ElementType`. Using `filter(Boolean)` is a safer and more idiomatic way to filter out falsy values while allowing TypeScript to correctly infer the resulting array type.
    ].filter(Boolean);
    
    return (
        <nav 
            className="fixed bottom-0 left-0 right-0 z-20 bg-card border-t border-border"
            style={{ paddingBottom: 'env(safe-area-inset-bottom)' } as React.CSSProperties}
        >
            <div className="flex items-center justify-around h-16">
                {navItems.map(item => <NavItem key={item.label} to={item.to} icon={item.icon} label={item.label} />)}
            </div>
        </nav>
    );
};


// --- Layout ---
export const Layout: React.FC<LayoutProps> = ({ children, appBarProps, showNavBar = true }) => {
    const { featureFlags } = useAppContext();
    const showNav = showNavBar && featureFlags.showNavBar;
    const showApp = appBarProps && featureFlags.showAppBar;
    
    const appBarHeight = appBarProps?.bottomContent ? '124px' : '64px';
    const navBarHeight = '64px';

    return (
        <div className="min-h-screen bg-background text-foreground">
            {showApp && <AppBar {...appBarProps} />}
            <main 
                className="relative"
                style={{
                    paddingTop: showApp ? `calc(${appBarHeight} + env(safe-area-inset-top))` : 'env(safe-area-inset-top)',
                    paddingBottom: showNav ? `calc(${navBarHeight} + env(safe-area-inset-bottom))` : 'env(safe-area-inset-bottom)',
                }}
            >
                {children}
            </main>
            {showNav && <NavBar />}
        </div>
    );
};