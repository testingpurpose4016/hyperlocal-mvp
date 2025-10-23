import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Layout } from '../../../shared/domain';
import { ContactListItem } from '../directorycomponents';
import { useDirectoryData } from '../directoryhooks';
import { useAuth } from '../../../shared/auth';
import { featureflags } from '../../../shared/featureflags';
import { AdminLocalContact } from '../../../shared/types';

const CollectionListScreen: React.FC = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { userId } = useAuth();
    const { collections, allContacts, isLoading } = useDirectoryData();
    const { collectionKey } = useParams<{ collectionKey: string }>();

    // Find the specific collection by key
    const collection = collections?.find(col => col.key === collectionKey);
    
    // Get contacts for this collection
    let collectionContacts: AdminLocalContact[] = [];
    if (collection && collection.type === 'manual' && allContacts) {
        // For manual collections, we would need to implement a way to link contacts to collections
        // For now, we'll show all contacts if it's a manual collection
        collectionContacts = allContacts;
    } else if (collection && collection.type === 'dynamic' && collectionKey === 'community_skills') {
        // For the community skills collection, we'll show all users who have professional skills
        collectionContacts = allContacts?.filter(contact => 
            contact.category.toLowerCase().includes('skill') || 
            contact.description?.toLowerCase().includes('skill')
        ) || [];
    }

    const appBarProps = {
        title: collection?.title || t('collection.defaultTitle', 'Collection'),
    };

    return (
        <Layout appBarProps={appBarProps}>
            <div className="space-y-4 pb-8 px-4">
                {isLoading ? (
                    <div className="space-y-4">
                        <div className="animate-pulse h-20 bg-secondary rounded-xl"></div>
                        <div className="animate-pulse h-20 bg-secondary rounded-xl"></div>
                    </div>
                ) : collectionContacts.length === 0 ? (
                    <div className="text-center py-8">
                        <p className="text-muted-foreground">{t('collection.no_items', 'No items in this collection')}</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {collectionContacts.map((contact: AdminLocalContact) => (
                            <ContactListItem 
                                key={contact._id} 
                                contact={contact} 
                            />
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
};

export { CollectionListScreen };