/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import * as React from 'react';
import { useAdminUsers } from '../../hooks';
import { Avatar, Badge, Button, Card } from '../../../../shared/components';
import { User, UserListItemProps } from '../../../../shared/types';
import { Edit } from 'lucide-react';
import { UserEditForm } from '../forms/UserEditForm';
import { AdminListSkeleton } from '../../../../shared/components';

const UserListItem: React.FC<UserListItemProps> = ({ user, onEdit }) => {
    const statusVariant = {
        active: 'success',
        warned: 'warning',
        suspended: 'destructive',
    }[user.status || 'active'] as 'success' | 'warning' | 'destructive';
    
    return (
        <Card className="flex items-center p-3 space-x-3">
            <Avatar src={user.profilePicture} fallback={user.name.charAt(0)} alt={user.name} size="lg" />
            <div className="flex-grow min-w-0">
                <p className="font-semibold truncate">{user.name}</p>
                <p className="text-sm text-muted-foreground">{user.role?.name || 'No Role'}</p>
            </div>
            <div className="flex-shrink-0 flex items-center space-x-2">
                <Badge variant={statusVariant} className="capitalize">{user.status}</Badge>
                <Button variant="ghost" size="sm" className="w-9 h-9 p-0" onClick={() => onEdit(user)}><Edit size={16} /></Button>
            </div>
        </Card>
    );
};

export const UsersTab: React.FC = () => {
    const users = useAdminUsers();
    const [editingUser, setEditingUser] = React.useState<User | null>(null);

    if (!users) {
        return <AdminListSkeleton />;
    }
    
    return (
        <div className="p-4">
            <div className="mb-4">
                <h2 className="text-lg font-bold">Manage Users</h2>
                <p className="text-sm text-muted-foreground">
                    Edit user roles, statuses, and managed locations.
                </p>
            </div>
            <div className="space-y-3">
                {users.map(user => <UserListItem key={user._id} user={user} onEdit={setEditingUser} />)}
            </div>
            <UserEditForm isOpen={!!editingUser} onClose={() => setEditingUser(null)} user={editingUser} />
        </div>
    );
};