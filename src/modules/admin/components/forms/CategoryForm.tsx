/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
/**
 * MIGRATION CHECKLIST:
 * - [x] Imports use adapters
 */
import * as React from 'react';
import { Button, BottomSheet, FloatingLabelInput, ImageUpload } from '../../../../shared/components';
import { X } from 'lucide-react';
import { ServiceCategory, CategoryFormProps } from '../../../../shared/types';
import { useCreateOrUpdateCategory } from '../../hooks';
import { useAppContext } from '../../../../shared/providers';

export const CategoryForm: React.FC<CategoryFormProps> = ({ isOpen, onClose, category }) => {
    const { saveCategory, isLoading: isSaving } = useCreateOrUpdateCategory(onClose);
    
    const [formState, setFormState] = React.useState<Partial<ServiceCategory>>({});
    const [iconFile, setIconFile] = React.useState<File | null>();
    const { t } = useAppContext();

    React.useEffect(() => {
        if (isOpen) {
            const initialFormState = category || { name: '', icon: '' };
            setFormState(initialFormState);
            setIconFile(undefined);
        }
    }, [category, isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await saveCategory({ ...formState, iconFile });
    };
    
    const isLoading = isSaving;

    return (
        <BottomSheet isOpen={isOpen} onClose={onClose} aria-labelledby="category-form-title">
            <div className="flex flex-col h-full">
                <header className="p-4 border-b border-border text-center relative flex-shrink-0">
                    <h2 id="category-form-title" className="font-semibold text-lg">{category?._id ? t('admin.form.editCategory.title') : t('admin.form.addCategory.title')}</h2>
                    <button type="button" onClick={onClose} aria-label={t('close')} className="absolute top-1/2 -translate-y-1/2 right-4 p-2 rounded-full hover:bg-accent"><X size={24} /></button>
                </header>
                <form onSubmit={(e) => { e.preventDefault(); void handleSubmit(e); }} className="flex-grow p-4 overflow-y-auto space-y-4">
                    <ImageUpload label="Icon" shape="circle" currentImage={formState.icon} onFileChange={setIconFile} />
                    <FloatingLabelInput 
                        id="name" 
                        name="name" 
                        label={t('admin.form.category.name')} 
                        value={formState.name || ''} 
                        onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                        required 
                    />
                    <Button type="submit" className="w-full" isLoading={isLoading}>
                        {category?._id ? t('saveChanges') : t('admin.form.addCategory.title')}
                    </Button>
                </form>
            </div>
        </BottomSheet>
    );
};