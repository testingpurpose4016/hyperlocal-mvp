/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
/**
 * MIGRATION CHECKLIST:
 * - [x] Imports use adapters
 */
import * as React from 'react';
import { MapPin, X } from 'lucide-react';
import { useAppContext } from '../../../shared/providers';
import { Button, BottomSheet } from '../../../shared/components';
import { useAllLocations } from '../hooks';
import { LocationSelector } from './LocationSelector';

export const LocationBar = () => {
  const [isSelectorOpen, setIsSelectorOpen] = React.useState(false);
  const { t, locationPath, setLocationPath } = useAppContext();
  const allLocations = useAllLocations();

  const locationDisplayString = React.useMemo(() => {
    if (!allLocations) return t('location.loading');
    if (locationPath.length === 0) return t('location.select');

    const lastLocationId = locationPath[locationPath.length - 1];
    const location = allLocations.find(l => l._id === lastLocationId);

    if (!location) return t('location.select');
    
    // Return just the most specific area name
    const pathParts = location.pathString.split(' > ');
    return pathParts[pathParts.length - 1];

  }, [locationPath, allLocations, t]);
  
  const handleSelectAndClose = (newPath: string[]) => {
      setLocationPath(newPath);
      setIsSelectorOpen(false);
  };

  return (
    <>
      <Button 
        variant="secondary"
        onClick={() => setIsSelectorOpen(true)}
        className="h-full flex-shrink-0 !rounded-full !py-3"
      >
        <MapPin size={16} className="mr-2 text-primary" />
        <span className="truncate">{locationDisplayString}</span>
      </Button>

      <BottomSheet isOpen={isSelectorOpen} onClose={() => setIsSelectorOpen(false)} className="h-[85vh]">
          <>
            <header className="p-4 border-b border-border text-center relative flex-shrink-0">
              <h2 className="font-semibold text-lg">{t('location.select.title')}</h2>
              <button type="button" onClick={() => setIsSelectorOpen(false)} className="absolute top-1/2 -translate-y-1/2 right-4 p-2 rounded-full hover:bg-accent" aria-label={t('close')}><X size={24} /></button>
            </header>
            <LocationSelector onSelect={handleSelectAndClose} />
          </>
      </BottomSheet>
    </>
  );
};