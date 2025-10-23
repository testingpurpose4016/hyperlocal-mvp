import React from 'react';
import { AdminLocalContact, User } from '../../../shared/types';
import { Avatar, Card, VerifiedBadge } from '../../../shared/components';
import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const ContactListItem: React.FC<{ contact: AdminLocalContact }> = ({ contact }) => {
    const navigate = useNavigate();
    return (
        <Card
            isPressable
            className="p-3 cursor-pointer hover:bg-accent transition-colors"
            onClick={() => navigate(`/provider/${contact._id}`)}
        >
            <div className="flex items-center space-x-4">
                <Avatar src={contact.avatar} alt={contact.name} fallback={contact.name.charAt(0)} size="lg" className="flex-shrink-0 rounded-lg" />
                <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-1.5">
                        <p className="font-bold truncate pr-2">{contact.name}</p>
                        {contact.isVerified && <VerifiedBadge size={16} />}
                    </div>
                    <p className="text-sm text-muted-foreground">{contact.category}</p>
                </div>
                 <ChevronRight className="text-muted-foreground flex-shrink-0" />
            </div>
        </Card>
    );
};

export const UserListItem: React.FC<{ user: User }> = ({ user }) => {
    const navigate = useNavigate();
    return (
        <Card
            isPressable
            className="p-3 cursor-pointer hover:bg-accent transition-colors"
            onClick={() => navigate(`/profile/${user._id}`)}
        >
            <div className="flex items-center space-x-4">
                <Avatar src={user.profilePicture} alt={user.name} fallback={user.name.charAt(0)} size="lg" className="flex-shrink-0 rounded-lg" />
                <div className="flex-1 min-w-0">
                    <p className="font-bold truncate pr-2">{user.name}</p>
                    <p className="text-sm text-muted-foreground truncate">{user.bio}</p>
                </div>
                 <ChevronRight className="text-muted-foreground flex-shrink-0" />
            </div>
        </Card>
    );
};