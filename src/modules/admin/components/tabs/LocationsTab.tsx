/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import * as React from 'react';
import { useAdminLocations, useDeleteLocation } from '../../hooks';
import { Button, Card, AlertDialog, Badge } from '../../../../shared/components';
import { SearchedLocation, LocationListItemProps } from '../../../../shared/types';
import { Edit, Trash2, PlusCircle, MapPin } from 'lucide-react';
import { LocationForm } from '../forms/LocationForm';
import { AdminListSkeleton } from '../../../../shared/components';
import { Id } from '../../../../convex/_generated/dataModel';
import { useAppContext } from '../../../../shared/providers';

const LocationListItem: React.FC<LocationListItemProps> = ({ location, onEdit, onDelete }) => {
    return (
        <Card className="flex items-center p-3 space-x-3">
            <MapPin size={20} className="text-muted-foreground flex-shrink-0" />
            <div className="flex-grow min-w-0">
                <p className="font-semibold truncate">{location.name}</p>
                <p className="text-xs text-muted-foreground">{location.pathString}</p>
            </div>
            <div className="flex-shrink-0 flex items-center space-x-2">
                <Badge variant="secondary" className="capitalize">{location.type}</Badge>
                <Button variant="ghost" size="sm" className="w-9 h-9 p-0" onClick={() => onEdit(location)}><Edit size={16} /></Button>
                <Button variant="ghost" size="sm" className="w-9 h-9 p-0 text-destructive" onClick={() => onDelete(location)}><Trash2 size={16} /></Button>
            </div>
        </Card>
    );
};

export const LocationsTab: React.FC = () => {
    const locations = useAdminLocations();
    const { deleteLocation, isLoading: isDeleting } = useDeleteLocation();
    const [selectedLocation, setSelectedLocation] = React.useState<SearchedLocation | null>(null);
    const [isFormOpen, setIsFormOpen] = React.useState(false);
    const [deletingLocation, setDeletingLocation] = React.useState<SearchedLocation | null>(null);
    const { t } = useAppContext();

    const handleOpenForm = (location?: SearchedLocation) => {
        setSelectedLocation(location || null);
        setIsFormOpen(true);
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
        setSelectedLocation(null);
    };

    if (!locations) {
        return <AdminListSkeleton />;
    }

    return (
        <div className="p-4">
            <div className="flex justify-between items-center mb-4">
                <div>
                    <h2 className="text-lg font-bold">Manage Locations</h2>
                    <p className="text-sm text-muted-foreground">Define the geographic hierarchy for listings.</p>
                </div>
                <Button onClick={() => handleOpenForm()} size="sm"><PlusCircle size={16} className="mr-2"/>Add New Location</Button>
            </div>
            <div className="space-y-3">
                {locations.map(location => <LocationListItem key={location._id} location={location} onEdit={handleOpenForm} onDelete={setDeletingLocation} />)}
            </div>
            <LocationForm isOpen={isFormOpen} onClose={handleCloseForm} location={selectedLocation} allLocations={locations || []} />
            <AlertDialog
                isOpen={!!deletingLocation}
                onClose={() => setDeletingLocation(null)}
                onConfirm={() => {
                    if (deletingLocation) {
                        void deleteLocation(deletingLocation._id);
                        setDeletingLocation(null);
                    }
                }}
                title="Delete Location"
                description={t('admin.delete.confirm', { item: deletingLocation?.name || '' })}
                confirmText="Delete"
                isLoading={isDeleting}
            />
        </div>
    );
};