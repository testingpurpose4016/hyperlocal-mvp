/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import * as React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Layout, AppBarProps, ContactListSkeleton, EmptyState } from '../../../shared/components';
import { useContactsByCategory } from '../hooks';
import { ArrowLeft } from 'lucide-react';
import { ContactListItem } from '../components';
import { useAppContext } from '../../../shared/providers';
import { NoListingsIllustration } from '../../../shared/assets';

export const ServiceListScreen = () => {
    const { categoryName } = useParams<{ categoryName: string }>();
    const navigate = useNavigate();
    const contactsData = useContactsByCategory(categoryName);
    const { t } = useAppContext();
    
    const appBarProps: AppBarProps = {
        title: decodeURIComponent(categoryName || 'Category'),
        leading: <button onClick={() => navigate('/')} className="flex items-center justify-center min-w-[44px] min-h-[44px] -ml-2 rounded-full hover:bg-accent" aria-label={t('goBack')}><ArrowLeft size={24} /></button>,
    };

    if (!contactsData) {
        return (
            <Layout appBarProps={appBarProps}>
                <div className="p-4">
                    <ContactListSkeleton />
                </div>
            </Layout>
        );
    }
    
    const allContacts = [...contactsData.featured, ...contactsData.regular];

    return (
        <Layout appBarProps={appBarProps}>
            <div className="p-4 space-y-3">
                {allContacts.length > 0 ? (
                    allContacts.map(contact => <ContactListItem key={contact._id} contact={contact} />)
                ) : (
                    <EmptyState
                        illustration={<NoListingsIllustration className="w-40 h-auto text-muted-foreground" />}
                        title={t('directory.serviceList.none')}
                        description={`There are currently no listings in the "${decodeURIComponent(categoryName || '')}" category. Check back later!`}
                    />
                )}
            </div>
        </Layout>
    );
};