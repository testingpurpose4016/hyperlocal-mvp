/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import * as React from 'react';
import { ChevronRight } from 'lucide-react';

export const ListItem: React.FC<{ icon: React.ElementType, label: string, onClick: () => void }> = ({ icon: Icon, label, onClick }) => (
  <button onClick={onClick} className="w-full flex items-center text-left p-4 hover:bg-accent transition-colors first:rounded-t-lg last:rounded-b-lg border-b last:border-b-0">
    <Icon className="text-muted-foreground mr-4" size={20} />
    <span className="flex-grow font-medium">{label}</span>
    <ChevronRight className="text-muted-foreground" size={16} />
  </button>
);