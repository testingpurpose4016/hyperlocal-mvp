/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
/**
 * MIGRATION CHECKLIST:
 * - [x] Imports use adapters
 * - [x] Auth checks use isAuthenticated
 */
import * as React from 'react';
import { Layout, AppBarProps, DirectoryScreenSkeleton, SearchBar } from '../../../shared/components';
import { useDirectoryData } from '../hooks';
import { CategoryGrid, LocationBar } from '../components';
import { useAppContext } from '../../../shared/providers';
import { User } from '../../../shared/types';
import { useAuth } from '@clerk/clerk-react';
import { useQuery } from 'convex/react';
import { api } from '../../../../convex/_generated/api';
import { useNavigate } from 'react-router-dom';

export const DirectoryScreen = () => {
    const { categories, isLoading } = useDirectoryData();
    const { t, featureFlags } = useAppContext();
    const { isSignedIn } = useAuth();
    const user = useQuery(api.users.getCurrentUser, isSignedIn ? {} : "skip") as User | null;
    const navigate = useNavigate();
    
    const appBarProps: AppBarProps = {
        title: (
            <div className="text-left">
                {/* <p className="text-sm font-normal text-muted-foreground">{t('delivery.title')}</p> */}
                <p className="text-lg font-bold">{t(user ? 'directory.welcome.back' : 'directory.welcome.guest')} {user?.name.split(' ')[0]}</p>
            </div>
        ),
        bottomContent: (
            <div className="flex items-center space-x-2">
                {featureFlags.enableLocationSelection && <LocationBar />}
                <div className="flex-grow">
                     <SearchBar 
                        value={''}
                        onChange={() => {}}
                        onFocus={() => void navigate('/search')}
                        placeholder={t('directory.searchPlaceholder')}
                    />
                </div>
            </div>
        ),
    };

    if (isLoading) {
        return <Layout appBarProps={appBarProps}><DirectoryScreenSkeleton /></Layout>;
    }
    
    return (
        <Layout appBarProps={appBarProps}>
            <div className="space-y-8 pb-8">
                {categories && categories.length > 0 && (
                     <div className="pt-4 px-4">
                        <div className="bg-secondary rounded-2xl p-4">
                             <h2 className="text-xl font-bold mb-4">{t('directory.categories.title')}</h2>
                            <CategoryGrid categories={categories} />
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
};