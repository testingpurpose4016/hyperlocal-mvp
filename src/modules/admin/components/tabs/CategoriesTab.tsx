/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import * as React from 'react';
import { useAdminCategories, useDeleteCategory } from '../../hooks';
import { Button, Card, AlertDialog } from '../../../../shared/components';
import { ServiceCategory, CategoryListItemProps } from '../../../../shared/types';
import { Edit, Trash2, PlusCircle, Image as ImageIcon } from 'lucide-react';
import { CategoryForm } from '../forms/CategoryForm';
import { AdminListSkeleton } from '../../../../shared/components';
import { Id } from '../../../../convex/_generated/dataModel';
import { useAppContext } from '../../../../shared/providers';
import { iconMap } from '../../../../shared/assets';
import { generateColorFromString } from '../../../../shared/utils/utils';

const CategoryListItem: React.FC<CategoryListItemProps> = ({ category, onEdit, onDelete }) => {
    const colors = generateColorFromString(category.name);
    // Determine if the icon is a URL (from upload) or a Lucide icon name
    const isUrl = category.icon && category.icon.startsWith('data:');
    const Icon = !isUrl && category.icon ? iconMap[category.icon] || ImageIcon : ImageIcon;

    const IconDisplay = () => (
        isUrl && category.icon ? (
            <img src={category.icon} alt={category.name} className="w-full h-full object-cover" />
        ) : (
            <Icon size={24} style={{ color: colors.color }} />
        )
    );

    return (
        <Card className="flex items-center p-3 space-x-3">
            <div 
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden" 
                style={{ backgroundColor: isUrl ? 'transparent' : colors.backgroundColor }}
            >
                <IconDisplay />
            </div>
            <p className="font-semibold flex-grow min-w-0 truncate">{category.name}</p>
            <div className="flex-shrink-0 flex items-center space-x-1">
                <Button variant="ghost" size="sm" className="w-9 h-9 p-0" onClick={() => onEdit(category)}><Edit size={16} /></Button>
                <Button variant="ghost" size="sm" className="w-9 h-9 p-0 text-destructive" onClick={() => onDelete(category)}><Trash2 size={16} /></Button>
            </div>
        </Card>
    );
};

export const CategoriesTab: React.FC = () => {
    const categories = useAdminCategories();
    const { deleteCategory, isLoading: isDeleting } = useDeleteCategory();
    const [selectedCategory, setSelectedCategory] = React.useState<ServiceCategory | null>(null);
    const [isFormOpen, setIsFormOpen] = React.useState(false);
    const [deletingCategory, setDeletingCategory] = React.useState<ServiceCategory | null>(null);
    const { t } = useAppContext();

    const handleOpenForm = (category?: ServiceCategory) => {
        setSelectedCategory(category || null);
        setIsFormOpen(true);
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
        setSelectedCategory(null);
    };

    if (!categories) {
        return <AdminListSkeleton />;
    }

    return (
        <div className="p-4">
            <div className="flex justify-between items-center mb-4">
                <div>
                    <h2 className="text-lg font-bold">Manage Categories</h2>
                    <p className="text-sm text-muted-foreground">Add, edit, or remove service categories.</p>
                </div>
                <Button onClick={() => handleOpenForm()} size="sm"><PlusCircle size={16} className="mr-2"/>Add New Category</Button>
            </div>
            <div className="space-y-3">
                {categories.map(category => <CategoryListItem key={category._id} category={category} onEdit={handleOpenForm} onDelete={setDeletingCategory} />)}
            </div>
            <CategoryForm isOpen={isFormOpen} onClose={handleCloseForm} category={selectedCategory} />
            <AlertDialog
                isOpen={!!deletingCategory}
                onClose={() => setDeletingCategory(null)}
                onConfirm={() => {
                    if (deletingCategory) {
                        void deleteCategory(deletingCategory._id);
                        setDeletingCategory(null);
                    }
                }}
                title="Delete Category"
                description={t('admin.delete.confirm', { item: deletingCategory?.name || '' })}
                confirmText="Delete"
                isLoading={isDeleting}
            />
        </div>
    );
};