/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import * as React from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Layout, AppBarProps, ContactListSkeleton, EmptyState, SearchBar } from '../../../shared/components';
import { useContactSearch } from '../hooks';
import { useRecentSearches, useDebounce } from '../../../shared/hooks';
import { ArrowLeft, X, History } from 'lucide-react';
import { ContactListItem } from '../components';
import { useAppContext } from '../../../shared/providers';
import { NoSearchResultsIllustration } from '../../../shared/assets';

export const SearchScreen = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();
    const { t } = useAppContext();
    
    const [query, setQuery] = React.useState(searchParams.get('q') || '');
    const debouncedQuery = useDebounce(query, 300);
    const searchResults = useContactSearch(debouncedQuery);
    const [recentSearches, addSearch] = useRecentSearches();

    const inputRef = React.useRef<HTMLInputElement>(null);
    
    // Auto-focus input on mount
    React.useEffect(() => {
        setTimeout(() => inputRef.current?.focus(), 100);
    }, []);

    // Update URL and add to recent searches when debounced query changes
    React.useEffect(() => {
        if (debouncedQuery) {
            addSearch(debouncedQuery);
            setSearchParams({ q: debouncedQuery }, { replace: true });
        } else if (searchParams.has('q')) {
            setSearchParams({}, { replace: true });
        }
    }, [debouncedQuery, addSearch, setSearchParams, searchParams]);

    const handleClear = () => {
        setQuery('');
        inputRef.current?.focus();
    };

    const appBarProps: AppBarProps = {
        title: '',
        leading: <button onClick={() => navigate(-1)} className="flex items-center justify-center min-w-[44px] min-h-[44px] -ml-2 rounded-full hover:bg-accent" aria-label={t('goBack')}><ArrowLeft size={24} /></button>,
        bottomContent: (
            <div className="relative">
                <SearchBar
                    ref={inputRef}
                    value={query}
                    onChange={setQuery}
                    placeholder={t('directory.searchPlaceholder')}
                />
                {query && (
                    <button onClick={handleClear} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full bg-muted hover:bg-muted/80">
                        <X size={16} />
                    </button>
                )}
            </div>
        )
    };

    const renderContent = () => {
        if (debouncedQuery) {
            if (searchResults === undefined) {
                return <div className="p-4"><ContactListSkeleton /></div>;
            }
            const allContacts = [...(searchResults?.featured || []), ...(searchResults?.regular || [])];
            if (allContacts.length > 0) {
                return (
                    <div className="p-4 space-y-3">
                        {allContacts.map(contact => <ContactListItem key={contact._id} contact={contact} />)}
                    </div>
                );
            }
            return (
                <EmptyState
                    illustration={<NoSearchResultsIllustration />}
                    title={t('directory.searchResults.none', { query: debouncedQuery })}
                    description={t('directory.searchResults.tryAgain')}
                />
            );
        }
        
        if (recentSearches.length > 0) {
            return (
                <div className="p-4">
                    <h2 className="font-semibold mb-3 px-2 text-muted-foreground">Recent Searches</h2>
                    <ul className="space-y-1">
                        {recentSearches.map((term, index) => (
                             <li key={index}>
                                <button onClick={() => setQuery(term)} className="w-full flex items-center p-3 hover:bg-accent rounded-lg text-left">
                                    <History size={18} className="mr-3 text-muted-foreground" />
                                    <span className="font-medium">{term}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            );
        }

        return null;
    };

    return (
        <Layout appBarProps={appBarProps} showNavBar={false}>
            {renderContent()}
        </Layout>
    );
};