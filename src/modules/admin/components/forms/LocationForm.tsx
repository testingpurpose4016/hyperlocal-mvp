/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
/**
 * MIGRATION CHECKLIST:
 * - [x] Imports use adapters
 */
import * as React from 'react';
import { Button, BottomSheet, Select, FloatingLabelInput } from '../../../../shared/components';
import { X } from 'lucide-react';
import { Location, SearchedLocation, LocationFormProps } from '../../../../shared/types';
import { useCreateOrUpdateLocation } from '../../hooks';
import { useAppContext } from '../../../../shared/providers';

const LOCATION_TYPES: Location['type'][] = ['country', 'state', 'city', 'area'];
const PARENT_MAP: Record<Location['type'], (Location['type'] | null)[]> = {
    country: [null],
    state: ['country'],
    city: ['state'],
    area: ['city'],
};

export const LocationForm: React.FC<LocationFormProps> = ({ isOpen, onClose, location, allLocations }) => {
    const { saveLocation, isLoading } = useCreateOrUpdateLocation(onClose);
    const [formState, setFormState] = React.useState<Partial<Location>>({});
    const { t } = useAppContext();

    React.useEffect(() => {
        if (isOpen) {
            setFormState(location || { name: '', type: 'area', parentId: null });
        }
    }, [location, isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormState(prev => {
            const newState = { ...prev, [name]: value };
            // Reset parent if type changes
            if (name === 'type') {
                newState.parentId = null;
            }
            return newState;
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await saveLocation(formState);
    };

    const possibleParentTypes = PARENT_MAP[formState.type || 'area'];
    const parentOptions = allLocations.filter(l => possibleParentTypes?.includes(l.type) && l._id !== formState._id);

    return (
        <BottomSheet isOpen={isOpen} onClose={onClose} aria-labelledby="location-form-title">
            <div className="flex flex-col h-full">
                <header className="p-4 border-b border-border text-center relative flex-shrink-0">
                    <h2 id="location-form-title" className="font-semibold text-lg">{location ? t('admin.form.editLocation.title') : t('admin.form.addLocation.title')}</h2>
                    <button type="button" onClick={onClose} aria-label={t('close')} className="absolute top-1/2 -translate-y-1/2 right-4 p-2 rounded-full hover:bg-accent"><X size={24} /></button>
                </header>
                <form onSubmit={(e) => { e.preventDefault(); void handleSubmit(e); }} className="flex-grow p-4 overflow-y-auto space-y-4">
                    <FloatingLabelInput 
                        id="name" 
                        name="name" 
                        label={t('admin.form.location.name')}
                        value={formState.name || ''} 
                        onChange={handleChange} 
                        required 
                    />
                    <div>
                        <p className="text-sm font-medium text-muted-foreground px-1">{t('admin.form.location.type')}</p>
                        <Select id="type" name="type" value={formState.type || ''} onChange={handleChange}>
                            {LOCATION_TYPES.map(type => <option key={type} value={type} className="capitalize">{type}</option>)}
                        </Select>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground px-1">{t('admin.form.location.parent')}</p>
                        <Select id="parentId" name="parentId" value={formState.parentId || ''} onChange={handleChange} disabled={formState.type === 'country'}>
                            <option value="">{t('location.none')}</option>
                            {parentOptions.map(opt => <option key={opt._id} value={opt._id}>{opt.name}</option>)}
                        </Select>
                    </div>

                    <Button type="submit" className="w-full" isLoading={isLoading}>
                        {location ? t('saveChanges') : t('admin.form.addLocation.title')}
                    </Button>
                </form>
            </div>
        </BottomSheet>
    );
};