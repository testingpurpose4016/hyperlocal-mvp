import * as React from 'react';
import { Input } from '../ui';
import { Search as SearchIcon } from 'lucide-react';
import { SearchBarProps } from '../types';

export const SearchBar = React.forwardRef<HTMLInputElement, SearchBarProps>(
  ({ value, onChange, placeholder, onFocus, onBlur }, ref) => {
    return (
      <div className="relative">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
        <Input
          ref={ref}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          onFocus={onFocus}
          onBlur={onBlur}
          className="pl-12 !py-3 !rounded-full bg-background border-transparent"
        />
      </div>
    );
  }
);
SearchBar.displayName = 'SearchBar';