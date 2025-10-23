import React from 'react';
//import { ServiceCategory } from '../../../shared/types';
import { useNavigate } from 'react-router-dom';
import { generateColorFromString } from '../../../shared/utils/utils';
import { iconMap } from '../../../shared/assets';
import { useHaptics } from '../../../shared/hooks';


export const CategoryGrid = ({ categories }: { categories: ServiceCategory[] }) => {
    const navigate = useNavigate();
    const { vibrate } = useHaptics();

    return (
        <div className="grid grid-cols-4 gap-y-4 gap-x-2">
            {categories.map(category => {
                const colors = generateColorFromString(category.name);
                // Fix: Replaced direct function call with React.createElement to fix type error.
                // React.ElementType is not guaranteed to be callable, but React.createElement can handle it.
                const IconComponent = category.icon?.startsWith('data:image') ? (
                    <img src={category.icon} alt={category.name} className="w-7 h-7" />
                ) : (
                    React.createElement(iconMap[category.icon || 'HelpCircle'] || iconMap['HelpCircle'], { size: 28, style: { color: colors.color }, strokeWidth: 2 })
                );

                return (
                    <button
                        key={category._id}
                        className="flex flex-col items-center justify-start text-center p-1 rounded-lg hover:bg-accent transition-colors space-y-2"
                        onClick={() => {
                            vibrate();
                            navigate(`/directory/category/${encodeURIComponent(category.name)}`);
                        }}
                        aria-label={`${category.name}, ${category.listingCount} listings`}
                    >
                        <div className="w-16 h-16 flex items-center justify-center rounded-full overflow-hidden" style={{ backgroundColor: colors.backgroundColor }}>
                            {IconComponent}
                        </div>
                        <p className="text-xs font-semibold leading-tight text-foreground mt-2">{category.name}</p>
                    </button>
                );
            })}
        </div>
    );
};