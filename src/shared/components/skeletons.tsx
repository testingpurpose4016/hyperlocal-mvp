/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';
import { Card, Skeleton } from './ui';
import { Layout } from './domain';
import { AdminListSkeletonProps, AppBarProps } from '../types';

// --- Card Skeletons ---

export const AdminContactCardSkeleton: React.FC = () => (
    <Card className="p-4 flex items-center justify-between">
        <div className="flex items-center space-x-4 flex-1">
            <Skeleton className="w-12 h-12 rounded-full" />
            <div className="space-y-2 flex-1">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
            </div>
        </div>
        <Skeleton className="w-12 h-12 rounded-full" />
    </Card>
);

export const AdminListItemSkeleton: React.FC = () => (
    <Card className="flex items-center p-3 space-x-3">
        <Skeleton className="w-10 h-10 rounded-full flex-shrink-0" />
        <div className="flex-grow min-w-0 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
        </div>
        <div className="flex-shrink-0 flex items-center space-x-1">
            <Skeleton className="w-9 h-9" />
            <Skeleton className="w-9 h-9" />
        </div>
    </Card>
);

export const AdminListSkeleton: React.FC<AdminListSkeletonProps> = ({ count = 5 }) => (
    <div className="p-4 space-y-3">
        {/* We don't show a skeleton for the "Add New" button to avoid layout shifts */}
        {[...Array(count)].map((_, i) => <AdminListItemSkeleton key={i} />)}
    </div>
);


export const ContactCardSkeleton: React.FC = () => (
    <div className="bg-card rounded-xl shadow-sm p-4">
        <div className="flex items-start justify-between">
            <div className="flex items-start space-x-4 flex-1 min-w-0">
                <Skeleton className="w-16 h-16 rounded-lg flex-shrink-0" />
                <div className="space-y-2 flex-1 mt-1">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-4 w-2/3" />
                </div>
            </div>
            <div className="flex flex-col items-center space-y-2 flex-shrink-0 ml-2">
                <Skeleton className="w-12 h-12 rounded-full" />
                <Skeleton className="w-6 h-6 rounded-full" />
            </div>
        </div>
    </div>
);

export const ContactListSkeleton: React.FC = () => (
    <div className="space-y-3">
        {[...Array(5)].map((_, i) => <ContactCardSkeleton key={i} />)}
    </div>
);

export const DirectoryScreenSkeleton: React.FC = () => (
    <div className="space-y-8">
        {/* Categories Skeleton */}
        <div className="pt-4 px-4">
            <div className="bg-secondary rounded-2xl p-4">
                <Skeleton className="h-6 w-1/3 mb-4" />
                <div className="grid grid-cols-4 gap-y-4 gap-x-2">
                    {[...Array(8)].map((_, i) => (
                        <div key={i} className="flex flex-col items-center space-y-2">
                            <Skeleton className="w-16 h-16 rounded-2xl" />
                            <Skeleton className="h-3 w-full" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
);


// --- Page Skeletons ---

const ReviewListItemSkeleton: React.FC = () => (
    <div className="flex space-x-4 py-4 border-b last:border-b-0">
        <Skeleton className="w-10 h-10 rounded-full flex-shrink-0" />
        <div className="flex-grow space-y-2">
            <div className="flex justify-between items-center">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-4 w-1/4" />
            </div>
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
        </div>
    </div>
);

export const ReviewListSkeleton: React.FC = () => (
    <Card className="p-4">
        <Skeleton className="h-6 w-1/2 mb-4" />
        <ReviewListItemSkeleton />
        <ReviewListItemSkeleton />
        <ReviewListItemSkeleton />
    </Card>
);

export const ProviderDetailSkeleton: React.FC = () => (
    <div className="relative">
        {/* Header Card Skeleton */}
        <div className="p-4">
            <div className="flex items-center space-x-2">
                 <Skeleton className="h-7 w-48" />
                 <Skeleton className="h-5 w-5 rounded-full" />
            </div>
            <Skeleton className="h-4 w-32 mt-1" />
            <div className="flex items-center space-x-2 mt-2">
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-4 w-20" />
            </div>
            <Skeleton className="h-12 w-full mt-4" />
        </div>

        <div className="p-4 space-y-6">
            {/* Description Skeleton */}
            <Card className="p-4 space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
            </Card>
            
            {/* Reviews Skeleton */}
            <ReviewListSkeleton />
        </div>
    </div>
);

export const ExploreScreenSkeleton: React.FC = () => {
    const appBarProps: AppBarProps = {
        title: <Skeleton className="h-6 w-32" />,
        bottomContent: <Skeleton className="h-10 w-full rounded-lg" />,
    };

    return (
        <Layout appBarProps={appBarProps}>
            <div className="space-y-4 px-4 pt-4">
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
            </div>
        </Layout>
    );
};


export const UserProfileSkeleton: React.FC = () => {
    return (
        <Layout appBarProps={{ title: '', className: 'bg-transparent border-none' }}>
            <div className="relative -mt-24">
                {/* Profile Header Card Skeleton */}
                <Card className="pt-20">
                    <div className="flex flex-col items-center text-center p-4">
                        <Skeleton className="w-24 h-24 rounded-full border-4 border-card" />
                        <Skeleton className="h-7 w-48 mt-3" />
                        <Skeleton className="h-4 w-64 mt-2" />
                        <Skeleton className="h-9 w-32 mt-4" />
                    </div>
                </Card>
            </div>
        </Layout>
    );
};