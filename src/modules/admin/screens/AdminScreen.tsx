/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import * as React from 'react';
import { Layout } from '../../../shared/components';
import { cn } from '../../../shared/components';
import { User as UserIcon, Building2, MapPin, ListTodo, X, Menu } from 'lucide-react';
import { useAppContext } from '../../../shared/providers';
import { useNavigate } from 'react-router-dom';
import { UsersTab, ListingsTab, CategoriesTab, LocationsTab } from '../components';
import { AdminTab, AdminNavLinkProps, AppBarProps } from '../../../shared/types';

const AdminNavLink: React.FC<AdminNavLinkProps> = ({ tab, activeTab, onClick }) => {
    const isActive = activeTab.label === tab.label;
    return (
        <button
            onClick={() => onClick(tab)}
            className={cn(
                'w-full flex items-center p-2 rounded-md text-sm font-medium transition-colors',
                isActive ? 'bg-primary/10 text-primary' : 'hover:bg-accent text-foreground'
            )}
        >
            <tab.icon size={18} className="mr-3 flex-shrink-0" />
            <span className="truncate">{tab.label}</span>
        </button>
    );
};


export const AdminScreen: React.FC = () => {
    const { t } = useAppContext();
    const navigate = useNavigate();
    
    const [isMobileNavOpen, setIsMobileNavOpen] = React.useState(false);

    const tabs: AdminTab[] = React.useMemo(() => [
        { label: t('admin.tabs.users'), content: <UsersTab />, icon: UserIcon },
        { label: t('admin.tabs.listings'), content: <ListingsTab />, icon: Building2 },
        { label: t('admin.tabs.categories'), content: <CategoriesTab />, icon: ListTodo },
        { label: t('admin.tabs.locations'), content: <LocationsTab />, icon: MapPin },
    ], [t]);
    
    const [activeTab, setActiveTab] = React.useState<AdminTab>(tabs[0]);
    
    const handleNavClick = (tab: AdminTab) => {
        setActiveTab(tab);
        setIsMobileNavOpen(false);
    };

    const appBarProps: AppBarProps = {
        title: t('admin.title'),
        leading: (
            <button onClick={() => setIsMobileNavOpen(true)} className="flex items-center justify-center min-w-[44px] min-h-[44px] -ml-2 rounded-full hover:bg-accent md:hidden" aria-label="Open menu">
                <Menu size={24} />
            </button>
        ),
        trailing: (
             <button onClick={() => navigate('/')} className="flex items-center justify-center min-w-[44px] min-h-[44px] -mr-2 rounded-full hover:bg-accent" aria-label={t('goBack')}>
                 <X size={24} />
             </button>
        )
    };
    
    const DesktopSidebar: React.FC = () => (
        <aside className="hidden md:block w-72 border-r bg-card p-4">
            <nav className="space-y-1">
                {tabs.map(tab => (
                    <AdminNavLink key={tab.label} tab={tab} activeTab={activeTab} onClick={handleNavClick} />
                ))}
            </nav>
        </aside>
    );

    const MobileSidebar: React.FC = () => (
         <>
            {isMobileNavOpen && (
                 <>
                    <div
                        className="fixed inset-0 bg-black/60 z-30 md:hidden"
                        onClick={() => setIsMobileNavOpen(false)}
                        aria-hidden="true"
                    />
                    <aside
                        className="fixed top-0 left-0 bottom-0 w-72 bg-card z-40 p-4 md:hidden"
                        style={{ paddingTop: `env(safe-area-inset-top)` } as React.CSSProperties}
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="font-semibold text-lg">{t('admin.title')}</h2>
                            <button onClick={() => setIsMobileNavOpen(false)} className="p-2 rounded-full hover:bg-accent">
                                <X size={24} />
                            </button>
                        </div>
                        <nav className="space-y-1">
                            {tabs.map(tab => (
                                <AdminNavLink key={tab.label} tab={tab} activeTab={activeTab} onClick={handleNavClick} />
                            ))}
                        </nav>
                    </aside>
                </>
            )}
        </>
    );

    return (
        <Layout appBarProps={appBarProps} showNavBar={false}>
            <div className="md:flex">
                <DesktopSidebar />
                <MobileSidebar />
                <main className="flex-1">
                    <h1 className="text-2xl font-bold font-heading mb-4 p-4 pb-0 md:hidden">{activeTab.label}</h1>
                    {activeTab.content}
                </main>
            </div>
        </Layout>
    );
};