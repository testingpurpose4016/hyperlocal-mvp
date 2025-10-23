/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import * as React from 'react';
import { useAdminListings, useDeleteListing } from '../../hooks';
import { Avatar, Button, Card, AlertDialog, VerifiedBadge } from '../../../../shared/components';
import { AdminLocalContact, ListingListItemProps } from '../../../../shared/types';
import { Edit, Trash2, PlusCircle } from 'lucide-react';
import { ListingForm } from '../forms/ListingForm';
import { AdminListSkeleton } from '../../../../shared/components';
import { Id } from '../../../../convex/_generated/dataModel';
import { useAppContext } from '../../../../shared/providers';

const ListingListItem: React.FC<ListingListItemProps> = ({ listing, onEdit, onDelete }) => {
    return (
        <Card className="flex items-center p-3 space-x-3">
            <Avatar src={listing.avatar} fallback={listing.name.charAt(0)} alt={listing.name} size="lg" />
            <div className="flex-grow min-w-0">
                <div className="flex items-center space-x-1.5">
                    <p className="font-semibold truncate">{listing.name}</p>
                    {listing.isVerified && <VerifiedBadge size={16} />}
                </div>
                <p className="text-sm text-muted-foreground">{listing.category}</p>
            </div>
            <div className="flex-shrink-0 flex items-center space-x-1">
                <Button variant="ghost" size="sm" className="w-9 h-9 p-0" onClick={() => onEdit(listing)}><Edit size={16} /></Button>
                <Button variant="ghost" size="sm" className="w-9 h-9 p-0 text-destructive" onClick={() => onDelete(listing)}><Trash2 size={16} /></Button>
            </div>
        </Card>
    );
};

export const ListingsTab: React.FC = () => {
    const listings = useAdminListings();
    const { deleteListing, isLoading: isDeleting } = useDeleteListing();
    const [selectedListing, setSelectedListing] = React.useState<AdminLocalContact | null>(null);
    const [isFormOpen, setIsFormOpen] = React.useState(false);
    const [deletingListing, setDeletingListing] = React.useState<AdminLocalContact | null>(null);
    const { t } = useAppContext();

    const handleOpenForm = (listing?: AdminLocalContact) => {
        setSelectedListing(listing || null);
        setIsFormOpen(true);
    };
    
    const handleCloseForm = () => {
        setIsFormOpen(false);
        setSelectedListing(null);
    };

    if (!listings) {
        return <AdminListSkeleton />;
    }
    
    return (
        <div className="p-4">
            <div className="flex justify-between items-center mb-4">
                <div>
                    <h2 className="text-lg font-bold">Manage Listings</h2>
                    <p className="text-sm text-muted-foreground">Add, edit, or remove business and service listings.</p>
                </div>
                <Button onClick={() => handleOpenForm()} size="sm"><PlusCircle size={16} className="mr-2"/>Add New Listing</Button>
            </div>
            <div className="space-y-3">
                {listings.map(listing => <ListingListItem key={listing._id} listing={listing} onEdit={handleOpenForm} onDelete={setDeletingListing} />)}
            </div>
            <ListingForm isOpen={isFormOpen} onClose={handleCloseForm} listing={selectedListing} />
            <AlertDialog
                isOpen={!!deletingListing}
                onClose={() => setDeletingListing(null)}
                onConfirm={() => {
                    if (deletingListing) {
                        void deleteListing(deletingListing._id);
                        setDeletingListing(null);
                    }
                }}
                title="Delete Listing"
                description={t('admin.delete.confirm', { item: deletingListing?.name || '' })}
                confirmText="Delete"
                isLoading={isDeleting}
            />
        </div>
    );
};