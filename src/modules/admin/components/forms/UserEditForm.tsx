/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
/**
 * MIGRATION CHECKLIST:
 * - [x] Imports use adapters
 */
import * as React from 'react';
import { Button, BottomSheet, Label, Select } from '../../../../shared/components';
import { X } from 'lucide-react';
import { User, Role, Location, UserEditFormProps } from '../../../../shared/types';
import { useUpdateUserAdmin, useFormDataForUserEdit } from '../../hooks';
import { useAppContext } from '../../../../shared/providers';
import { Id } from '../../../../convex/_generated/dataModel';

export const UserEditForm: React.FC<UserEditFormProps> = ({ isOpen, onClose, user }) => {
    const { mutate: updateUser, isLoading } = useUpdateUserAdmin(onClose);
    const formData: { roles: Role[], locations: Location[] } | undefined = useFormDataForUserEdit();
    const allRoles = formData?.roles;
    const manageableLocations = formData?.locations;
    const { t } = useAppContext();

    const [roleId, setRoleId] = React.useState('');
    const [status, setStatus] = React.useState<User['status']>('active');
    const [locationId, setLocationId] = React.useState<string | undefined>('');

    React.useEffect(() => {
        if (user) {
            setRoleId(user.roleId || '');
            setStatus(user.status || 'active');
            setLocationId(user.locationId || '');
        }
    }, [user, isOpen]);
    
    const selectedRole = React.useMemo(() => allRoles?.find(r => r._id === roleId), [allRoles, roleId]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (user) {
            const finalLocationId = selectedRole?.key === 'manager' ? (locationId || null) : null;
            await updateUser({
                userId: user._id,
                roleId: roleId as Id<'roles'>,
                status,
                locationId: finalLocationId as Id<'locations'> | null,
            });
        }
    };
    
    const userStatuses: NonNullable<User['status']>[] = ['active', 'warned', 'suspended'];
    
    return (
        <BottomSheet isOpen={isOpen} onClose={onClose} aria-labelledby="user-edit-form-title">
            <div className="flex flex-col h-full">
                <header className="p-4 border-b border-border text-center relative flex-shrink-0">
                    <h2 id="user-edit-form-title" className="font-semibold text-lg">{t('admin.form.editUser.title', { name: user?.name || '' })}</h2>
                    <button type="button" onClick={onClose} aria-label={t('close')} className="absolute top-1/2 -translate-y-1/2 right-4 p-2 rounded-full hover:bg-accent"><X size={24} /></button>
                </header>
                <form onSubmit={(e) => { e.preventDefault(); void handleSubmit(e); }} className="flex-grow p-4 overflow-y-auto space-y-4">
                    <div>
                        <Label htmlFor="roleId">{t('admin.form.user.role')}</Label>
                        <Select id="roleId" name="roleId" value={roleId} onChange={(e) => setRoleId(e.target.value)} disabled={!allRoles}>
                            {allRoles?.map((role: Role) => <option key={role._id} value={role._id}>{role.name}</option>)}
                        </Select>
                    </div>
                     <div>
                        <Label htmlFor="status">{t('admin.form.user.status')}</Label>
                        <Select id="status" name="status" value={status} onChange={(e) => setStatus(e.target.value as User['status'])}>
                            {userStatuses.map(s => <option key={s} value={s} className="capitalize">{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                        </Select>
                    </div>

                    {selectedRole?.key === 'manager' && (
                         <div>
                            <Label htmlFor="locationId">{t('admin.form.user.managedLocation')}</Label>
                            <Select id="locationId" name="locationId" value={locationId || ''} onChange={(e) => setLocationId(e.target.value)} disabled={!manageableLocations?.length}>
                                <option value="">{t('location.none')}</option>
                                {manageableLocations?.map((loc) => <option key={loc._id} value={loc._id}>{loc.name}</option>)}
                            </Select>
                        </div>
                    )}

                    <Button type="submit" className="w-full" isLoading={isLoading}>
                        {t('saveChanges')}
                    </Button>
                </form>
            </div>
        </BottomSheet>
    );
};