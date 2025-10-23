/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
/**
 * MIGRATION CHECKLIST:
 * - [x] Imports use adapters
 */
import * as React from 'react';
import { Button, BottomSheet, Select, Switch, ImageUpload, FloatingLabelInput, FloatingLabelTextarea } from '../../../../shared/components';
import { X } from 'lucide-react';
import { AdminLocalContact, ServiceCategory, Location, ListingFormProps } from '../../../../shared/types';
import { useCreateOrUpdateListing, useFormDataForListingForm } from '../../hooks';
import { useAppContext } from '../../../../shared/providers';

export const ListingForm: React.FC<ListingFormProps> = ({ isOpen, onClose, listing }) => {
    const { saveListing, isLoading: isSaving } = useCreateOrUpdateListing(onClose);
    const formData: { categories: ServiceCategory[], locations: Location[] } | undefined = useFormDataForListingForm();
    
    const [formState, setFormState] = React.useState<Partial<AdminLocalContact>>({});
    const [avatarFile, setAvatarFile] = React.useState<File | null>();
    const { t } = useAppContext();

    React.useEffect(() => {
        if (isOpen) {
            const initialFormState = listing || {
                name: '', number: '',
                category: formData?.categories?.[0]?.name || '',
                description: '', isVerified: false, is247: false,
            };
            setFormState(initialFormState);
            setAvatarFile(undefined);
        }
    }, [listing, isOpen, formData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormState(prev => ({ ...prev, [name]: value }));
    };

    const handleSwitchChange = (name: keyof AdminLocalContact) => (checked: boolean) => {
        setFormState(prev => ({ ...prev, [name]: checked }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await saveListing({ ...formState, avatarFile });
    };
    
    const isLoading = isSaving;
    
    return (
        <BottomSheet isOpen={isOpen} onClose={onClose} aria-labelledby="listing-form-title" fullscreen>
            <div className="flex flex-col h-full">
                <header className="p-4 border-b border-border text-center relative flex-shrink-0">
                    <h2 id="listing-form-title" className="font-semibold text-lg">{listing?._id ? t('admin.form.editListing.title') : t('admin.form.addListing.title')}</h2>
                    <button type="button" onClick={onClose} aria-label={t('close')} className="absolute top-1/2 -translate-y-1/2 right-4 p-2 rounded-full hover:bg-accent"><X size={24} /></button>
                </header>
                <form onSubmit={(e) => { e.preventDefault(); void handleSubmit(e); }} className="flex-grow p-4 overflow-y-auto space-y-4">
                    <ImageUpload label="Avatar" shape="square" currentImage={formState.avatar} onFileChange={setAvatarFile} />
                    <FloatingLabelInput id="name" name="name" label={t('admin.form.listing.name')} value={formState.name || ''} onChange={handleChange} required />
                    <FloatingLabelInput id="number" name="number" type="tel" label={t('admin.form.listing.phone')} value={formState.number || ''} onChange={handleChange} required />
                    <div>
                        <p className="text-sm font-medium text-muted-foreground px-1">{t('admin.form.listing.location')}</p>
                        <Select id="locationId" name="locationId" value={formState.locationId || ''} onChange={handleChange} required disabled={!formData?.locations}>
                            <option value="">{t('admin.form.listing.selectArea')}</option>
                            {formData?.locations?.map((loc: Location) => <option key={loc._id} value={loc._id}>{loc.name}</option>)}
                        </Select>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground px-1">{t('admin.form.listing.category')}</p>
                        <Select id="category" name="category" value={formState.category || ''} onChange={handleChange} disabled={!formData?.categories}>
                            {formData?.categories?.map((cat: ServiceCategory) => <option key={cat._id} value={cat.name}>{cat.name}</option>)}
                        </Select>
                    </div>
                    <FloatingLabelTextarea id="description" name="description" label={t('admin.form.listing.description')} value={formState.description || ''} onChange={handleChange} rows={4} />
                    <div className="flex items-center justify-between p-2 rounded-lg bg-secondary/50">
                        <p className="font-medium text-sm">{t('admin.form.listing.verified')}</p>
                        <Switch id="isVerified" checked={!!formState.isVerified} onCheckedChange={handleSwitchChange('isVerified')} />
                    </div>
                     <div className="flex items-center justify-between p-2 rounded-lg bg-secondary/50">
                        <p className="font-medium text-sm">24/7 Available</p>
                        <Switch id="is247" checked={!!formState.is247} onCheckedChange={handleSwitchChange('is247')} />
                    </div>
                    <Button type="submit" className="w-full" isLoading={isLoading}>
                        {listing?._id ? t('saveChanges') : t('admin.form.addListing.title')}
                    </Button>
                </form>
            </div>
        </BottomSheet>
    );
};