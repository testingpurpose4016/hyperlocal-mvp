/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
/**
 * MIGRATION CHECKLIST:
 * - [x] Imports use adapters
 */
import * as React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Layout, Button, Card, VerifiedBadge, StarRating, BottomSheet, FloatingLabelTextarea, Avatar, EmptyState, ProviderDetailSkeleton, ReviewListSkeleton } from '../../../shared/components';
import { useContactById, useReviewsByProvider, useAddReview } from '../hooks';
import { ArrowLeft, Phone, Edit, MessageSquare } from 'lucide-react';
import { useAppContext } from '../../../shared/providers';
import { Id } from '../../../../convex/_generated/dataModel';
import { Review, ReviewSheetProps, ReviewListItemProps, AppBarProps } from '../../../shared/types';
import { NoListingsIllustration } from '../../../shared/assets';

const ReviewSheet: React.FC<ReviewSheetProps> = ({ providerId, isOpen, onClose }) => {
    const { t } = useAppContext();
    const [rating, setRating] = React.useState(0);
    const [comment, setComment] = React.useState('');
    const { addReview, isAddingReview } = useAddReview(() => {
        onClose();
        setRating(0);
        setComment('');
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addReview({ providerId, rating, comment });
    };

    return (
        <BottomSheet isOpen={isOpen} onClose={onClose}>
            <form onSubmit={handleSubmit} className="p-4">
                <h2 className="text-lg font-bold text-center mb-4">{t('provider.reviews.write')}</h2>
                <div className="flex justify-center mb-4">
                    <StarRating rating={rating} onRatingChange={setRating} size={36} />
                </div>
                <FloatingLabelTextarea
                    id="comment"
                    label={t('provider.reviews.yourComment')}
                    value={comment}
                    onChange={e => setComment(e.target.value)}
                    rows={4}
                />
                <Button type="submit" className="w-full mt-4" isLoading={isAddingReview}>
                    {t('provider.reviews.submit')}
                </Button>
            </form>
        </BottomSheet>
    );
};


const ReviewListItem: React.FC<ReviewListItemProps> = ({ review }) => {
    const { t } = useAppContext();
    return (
        <div className="flex space-x-3 py-4 border-b border-border/50 last:border-b-0">
            <Avatar src={review.user?.profilePicture} fallback={review.user?.name.charAt(0) || '?'} alt={review.user?.name || t('provider.anonymous')} size="md" />
            <div className="flex-grow">
                <div className="flex justify-between items-center">
                    <p className="font-semibold">{review.user?.name || t('provider.anonymous')}</p>
                    <p className="text-xs text-muted-foreground">{new Date(review.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="mt-1">
                    <StarRating rating={review.rating} />
                </div>
                {review.comment && <p className="text-foreground mt-2 text-sm">{review.comment}</p>}
            </div>
        </div>
    );
};

export const ProviderDetailScreen = () => {
    const { contactId } = useParams<{ contactId: string }>();
    const navigate = useNavigate();
    const { t } = useAppContext();
    const contact = useContactById(contactId);
    const reviews = useReviewsByProvider(contactId);
    const [isReviewSheetOpen, setIsReviewSheetOpen] = React.useState(false);


    // Loading state - only show loading when contact is explicitly undefined (still loading)
    if (contact === undefined) {
        console.log('ProviderDetailScreen - Loading state');
        return <Layout appBarProps={{title: 'Loading...'}}><ProviderDetailSkeleton /></Layout>;
    }
    
    // No contactId or not found state
    if (contact === null) {
        // This could be because no contactId was provided or the contact wasn't found
        if (!contactId) {
            console.log('ProviderDetailScreen - No contactId provided');
            const errorBar: AppBarProps = {
                title: t('provider.invalidRequest'),
                leading: <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-accent"><ArrowLeft size={24} /></button>
            }
            return <Layout appBarProps={errorBar}><div className="p-4 text-center">{t('provider.invalidRequest')}</div></Layout>;
        } else {
            console.log('ProviderDetailScreen - Contact not found');
            const errorBar: AppBarProps = {
                title: t('provider.notFound'),
                leading: <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-accent"><ArrowLeft size={24} /></button>
            }
            return <Layout appBarProps={errorBar}><div className="p-4 text-center">{t('provider.notFound')}</div></Layout>;
        }
    }

     const appBarProps: AppBarProps = {
        title: contact.name,
        leading: <button onClick={() => navigate(-1)} className="flex items-center justify-center min-w-[44px] min-h-[44px] -ml-2 rounded-full hover:bg-accent" aria-label={t('goBack')}><ArrowLeft size={24} /></button>,
    };

    return (
        <>
            <Layout appBarProps={appBarProps}>
                <article>
                    <div className="p-4 space-y-4">
                        <div className="flex items-center space-x-2">
                            <h1 className="text-3xl font-bold font-heading">{contact.name}</h1>
                            {contact.isVerified && <VerifiedBadge />}
                        </div>
                        <p className="font-medium text-muted-foreground -mt-3">{contact.category}</p>

                        <div className="flex items-center space-x-2">
                           <StarRating rating={contact.averageRating || 0} />
                           <span className="text-sm text-muted-foreground">{t('provider.reviews', { count: contact.reviewCount || 0 })}</span>
                        </div>

                        <div className="flex space-x-2">
                            <a href={`tel:${contact.number}`} className="flex-1">
                                <Button className="w-full" size="lg" children={<><Phone size={16} className="mr-2" />{t('provider.callNow')}</>} />
                            </a>
                            <Button variant="secondary" size="lg" onClick={() => setIsReviewSheetOpen(true)}>
                                <Edit size={16} />
                            </Button>
                        </div>
                         
                        {contact.description && (
                            <Card className="p-4">
                                <h2 className="font-bold mb-2">{t('provider.details.title')}</h2>
                                <p className="text-foreground whitespace-pre-wrap">{contact.description}</p>
                            </Card>
                        )}
                        
                        <Card className="p-4">
                            <h2 className="font-bold mb-2">{t('provider.reviews.title')}</h2>
                            {reviews === undefined && <ReviewListSkeleton />}
                            {reviews === null && (
                                <div className="text-center text-muted-foreground py-4">
                                    {t('provider.reviews.notAvailable')}
                                </div>
                            )}
                            {reviews && reviews.length > 0 && (
                                <div>
                                    {reviews.map(review => <ReviewListItem key={review._id} review={review} />)}
                                </div>
                            )}
                             {reviews && reviews.length === 0 && (
                                 <EmptyState
                                    illustration={<MessageSquare size={48} className="text-muted-foreground" />}
                                    title={t('provider.reviews.empty.title')}
                                    description={t('provider.reviews.empty.description')}
                                 />
                             )}
                        </Card>
                    </div>
                </article>
            </Layout>
            <ReviewSheet providerId={contact._id} isOpen={isReviewSheetOpen} onClose={() => setIsReviewSheetOpen(false)} />
        </>
    );
};