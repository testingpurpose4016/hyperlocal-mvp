/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
/**
 * MIGRATION CHECKLIST:
 * - [x] Imports use adapters
 */
import * as React from 'react';
import { Search, Target, MapPin } from 'lucide-react';
import { SearchedLocation, LocationSelectorProps } from '../../../shared/types';
import { useAppContext, useToast } from '../../../shared/providers';
import { useGeolocation } from '../../../shared/hooks';
import { Input, Button, Skeleton } from '../../../shared/components';
import { useLocationSearch, useAllLocations } from '../hooks';

export const LocationSelector: React.FC<LocationSelectorProps> = ({ onSelect }) => {
    const [searchQuery, setSearchQuery] = React.useState('');
    const { t, locationPath } = useAppContext();
    const { getLocation, isLoading: isGettingLocation, error } = useGeolocation();
    const { showToast } = useToast();
    
    const allLocations = useAllLocations();
    const searchResults = useLocationSearch(searchQuery);

    const locationsToDisplay = searchQuery.length > 0 ? searchResults : allLocations;

    const groupedLocations = React.useMemo(() => {
        if (!locationsToDisplay) return null;

        const areas = locationsToDisplay.filter(loc => loc.type === 'area');

        const groups: Record<string, SearchedLocation[]> = {};
        for (const location of areas) {
            const pathParts = location.pathString.split(' > ');
            const city = pathParts.length > 1 ? pathParts[pathParts.length - 2] : 'Other';
            if (!groups[city]) {
                groups[city] = [];
            }
            groups[city].push(location);
        }
        return groups;
        
    }, [locationsToDisplay]);


    const handleSelect = (location: SearchedLocation) => {
        onSelect(location.pathIds);
    };

    const handleUseCurrentLocation = async () => {
        try {
            await getLocation();
            showToast(t('location.success.mock'), 'success');
            onSelect(['loc-1', 'loc-2', 'loc-3', 'loc-5']); 
        } catch(e) {
            const message = error?.message || t('location.error.permissionDenied');
            showToast(t('location.error.generic', { message }), 'error');
        }
    };
  
    return (
      <div className="flex flex-col flex-grow overflow-hidden">
        <div className="p-4 flex-shrink-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <Input 
              placeholder={t('location.search.placeholder')} 
              className="pl-10 !py-3 !rounded-full bg-secondary border-transparent focus:bg-card focus:border-ring"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="ghost" onClick={handleUseCurrentLocation} className="w-full justify-start mt-2 text-primary font-semibold disabled:opacity-50" disabled={isGettingLocation}>
            <Target size={20} className="mr-3" />
            <span>{t('location.useCurrent')}</span>
          </Button>
        </div>
        <ul className="flex-grow overflow-y-auto px-4 pb-4">
            {locationsToDisplay === undefined && (
                 <div className="space-y-4 pt-2">
                    {[...Array(2)].map((_, i) => (
                         <div key={i}>
                            <Skeleton className="h-5 w-1/3 mb-3" />
                            <div className="space-y-1">
                                <Skeleton className="h-14 w-full" />
                                <Skeleton className="h-14 w-full" />
                            </div>
                        </div>
                    ))}
                 </div>
            )}
            
            {groupedLocations && Object.entries(groupedLocations).map(([city, areas]) => (
                 <React.Fragment key={city}>
                    <h3 className="font-semibold text-muted-foreground px-3 py-3 sticky top-0 bg-card/95 backdrop-blur-sm -mx-4">{city}</h3>
                    <ul>
                       {Array.isArray(areas) && areas.map(location => {
                            const isSelected = locationPath.join(',') === location.pathIds.join(',');
                            return (
                                <li key={location._id} onClick={() => handleSelect(location)} className={`flex items-start p-3 border-b border-border/50 cursor-pointer hover:bg-accent rounded-lg last:border-b-0 ${isSelected ? 'bg-primary/10' : ''}`}>
                                    <MapPin className="mr-3 text-muted-foreground mt-1 flex-shrink-0" size={20} />
                                    <div>
                                        <p className="font-medium text-foreground">{location.name}</p>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </React.Fragment>
            ))}

           {locationsToDisplay?.length === 0 && searchQuery.length > 0 && <p className="text-center text-muted-foreground p-4">{t('location.notFound')}</p>}
        </ul>
      </div>
  );
};