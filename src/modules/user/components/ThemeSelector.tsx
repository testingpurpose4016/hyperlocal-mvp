/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import * as React from 'react';
import { useTheme, useAppContext } from '../../../shared/providers';
import { cn } from '../../../shared/components';
import { Sun, Moon, Laptop } from 'lucide-react';
import { useHaptics } from '../../../shared/hooks';

export const ThemeSelector = ({ className }: { className?: string }) => {
    const { theme, setTheme } = useTheme();
    const { vibrate } = useHaptics();
    const { t } = useAppContext();
    const themes = [
        { name: t('user.theme.light') || 'Light', value: 'light', icon: Sun },
        { name: t('user.theme.dark') || 'Dark', value: 'dark', icon: Moon },
        { name: t('user.theme.system') || 'System', value: 'system', icon: Laptop },
    ];

    return (
        <div className={cn("p-3", className)}>
            <p className="text-sm font-medium text-muted-foreground px-1">{t('user.theme.title') || 'Theme'}</p>
            <div className="grid grid-cols-3 gap-2 mt-2 rounded-lg bg-secondary p-1">
                {themes.map((item) => (
                    <button
                        key={item.value}
                        onClick={() => {
                            setTheme(item.value as any);
                            vibrate();
                        }}
                        className={cn(
                            "flex flex-col items-center justify-center space-y-1 p-2 rounded-md text-sm font-medium transition-colors",
                            theme === item.value ? 'bg-card shadow-sm text-primary' : 'text-muted-foreground hover:bg-card/50'
                        )}
                    >
                        <item.icon size={20} />
                        <span>{item.name}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};