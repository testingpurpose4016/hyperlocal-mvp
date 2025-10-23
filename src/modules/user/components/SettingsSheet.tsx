/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast, useAppContext } from '../../../shared/providers';
import { useSignOut } from '../hooks';
import { User, Role } from '../../../shared/types';
import { Button, BottomSheet, AlertDialog } from '../../../shared/components';
import { LogOut, ChevronRight, X, Shield } from 'lucide-react';
import { ListItem } from '../../../shared/components/ListItem';
import { ThemeSelector } from './ThemeSelector';

export const SettingsSheet = ({ isOpen, onClose, user, role }: { isOpen: boolean, onClose: () => void, user: User, role?: Role | null }) => {
    const { showToast } = useToast();
    const { signOut, isSigningOut } = useSignOut();
    const { t, featureFlags } = useAppContext();
    const navigate = useNavigate();
    const [isConfirmingSignOut, setIsConfirmingSignOut] = React.useState(false);
    
    const placeholderClick = () => {
        showToast(t('user.settings.placeholderToast') || 'Feature coming soon!');
    };

    const legalItems = [
        { label: t('footer.faqs') || 'FAQs', onClick: placeholderClick },
        { label: t('footer.contact') || 'Contact', onClick: placeholderClick },
        { label: t('user.legal.privacy') || 'Privacy Policy', onClick: placeholderClick },
        { label: t('user.legal.terms') || 'Terms of Service', onClick: placeholderClick },
    ];
    
    const handleAdminClick = () => {
        onClose();
        void navigate('/admin');
    }
    
    return (
        <>
            <BottomSheet isOpen={isOpen} onClose={onClose} className="h-auto" aria-labelledby="settings-title">
                <>
                <header className="p-4 border-b border-border text-center relative flex-shrink-0">
                    <h2 id="settings-title" className="font-semibold text-lg">{t('user.settings.title') || 'Settings'}</h2>
                    <button type="button" onClick={onClose} aria-label={t('close') || 'Close'} className="absolute top-1/2 -translate-y-1/2 right-4 flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full hover:bg-accent"><X size={24} /></button>
                </header>
                <div className="p-2 space-y-4">
                    {(role?.key === 'super_admin' || role?.key === 'manager') && (
                        <div className="p-3">
                            <Button variant="secondary" onClick={handleAdminClick} className="w-full" children={<><Shield size={16} className="mr-2" />{t('admin.title') || 'Admin Panel'}</>} />
                        </div>
                    )}

                    {featureFlags.enableThemeSelection && <ThemeSelector />}
                    
                    <div>
                         <h3 className="px-4 pb-1 text-sm font-semibold text-muted-foreground uppercase tracking-wider">{t('user.settings.legalAndInfo') || 'Legal & Info'}</h3>
                         <div className="rounded-lg border">
                             {legalItems.map(item => (
                                <ListItem key={item.label} icon={ChevronRight} label={item.label} onClick={item.onClick} />
                            ))}
                         </div>
                    </div>

                    <div className="p-3 mt-4">
                        <Button variant="destructive" onClick={() => setIsConfirmingSignOut(true)} className="w-full" isLoading={isSigningOut} children={<><LogOut size={16} className="mr-2" />{t('user.signOut.button') || 'Sign Out'}</>} />
                    </div>
                </div>
                </>
            </BottomSheet>
            <AlertDialog
                isOpen={isConfirmingSignOut}
                onClose={() => setIsConfirmingSignOut(false)}
                onConfirm={() => void signOut()}
                title={t('user.signOut.button') || 'Sign Out'}
                description={t('user.signOut.confirm') || 'Are you sure you want to sign out?'}
                confirmText={t('user.signOut.button') || 'Sign Out'}
                isLoading={isSigningOut}
            />
        </>
    );
};