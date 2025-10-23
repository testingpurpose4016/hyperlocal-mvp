/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import * as React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Loader2, X, Check, AlertTriangle, Info, CheckCircle, BadgeCheck, UploadCloud, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { ToastStateContext } from '../providers';
import {
    BadgeProps,
    ButtonProps,
    CardProps,
    AvatarProps,
    VerifiedBadgeProps,
    SwitchProps,
    FloatingLabelInputProps,
    FloatingLabelTextareaProps,
    ImageUploadProps,
    BottomSheetProps,
    AlertDialogProps,
    StarRatingProps,
    EmptyStateProps,
    TabsProps,
    Tab
} from '../types';

// --- UTILS ---
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- ATOMS ---
export const Skeleton = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("animate-pulse rounded-md bg-muted", className)} {...props} />
);

export const Badge: React.FC<BadgeProps> = ({ className, variant = 'secondary', ...props }) => {
    const variants = {
        primary: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        destructive: "bg-destructive text-destructive-foreground",
        success: "bg-success text-success-foreground",
        warning: "bg-warning text-warning-foreground",
    };
    return <div className={cn("px-2.5 py-0.5 text-xs font-semibold rounded-full", variants[variant], className)} {...props} />;
};


// --- Button ---
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, children, variant = 'primary', size = 'md', isLoading = false, ...props }, ref) => {
        const variants = {
            primary: "bg-primary text-primary-foreground hover:bg-primary/90",
            secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
            ghost: "hover:bg-accent hover:text-accent-foreground",
            destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        };
        const sizes = {
            sm: "h-9 px-3 rounded-md text-sm",
            md: "h-10 px-4 py-2",
            lg: "h-12 px-8 rounded-lg text-base",
        };
        return (
            <button
                className={cn(
                    "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ring ring-offset-background disabled:opacity-50 disabled:pointer-events-none",
                    variants[variant], sizes[size], className
                )}
                disabled={isLoading || props.disabled}
                ref={ref}
                {...props}
            >
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                {children}
            </button>
        );
    }
);
Button.displayName = "Button";


// --- Card ---
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className, isPressable, ...props }, ref) => (
        <div
            ref={ref}
            className={cn(
                "rounded-lg border bg-card text-card-foreground shadow-sm",
                isPressable && "active:scale-[0.98] transition-transform duration-100",
                className
            )}
            {...props}
        />
    )
);
Card.displayName = "Card";


// --- Avatar ---
export const Avatar: React.FC<AvatarProps> = ({ src, alt, fallback, size = 'md', className }) => {
    const sizes = {
        sm: 'h-8 w-8 text-xs',
        md: 'h-10 w-10 text-sm',
        lg: 'h-16 w-16 text-xl',
        xl: 'h-24 w-24 text-3xl',
    };
    return (
        <div className={cn("relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full items-center justify-center bg-muted font-bold text-muted-foreground", sizes[size], className)}>
            {src ? <img src={src} alt={alt} className="aspect-square h-full w-full object-cover" /> : <span>{fallback}</span>}
        </div>
    );
};

// --- Verified Badge ---
export const VerifiedBadge: React.FC<VerifiedBadgeProps> = ({ size = 24 }) => (
    <div className="flex-shrink-0 text-info">
        <BadgeCheck size={size} fill="currentColor" strokeWidth={1.5} className="stroke-card" />
    </div>
);


// --- FORM ELEMENTS ---
export const Label = React.forwardRef<HTMLLabelElement, React.LabelHTMLAttributes<HTMLLabelElement>>(({ className, ...props }, ref) => (
    <label ref={ref} className={cn("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70", className)} {...props} />
));
Label.displayName = "Label";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => (
    <input className={cn("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background disabled:cursor-not-allowed disabled:opacity-50", className)} ref={ref} {...props} />
));
Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => (
  <textarea className={cn("flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background disabled:cursor-not-allowed disabled:opacity-50", className)} ref={ref} {...props} />
));
Textarea.displayName = "Textarea";

export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(({ className, children, ...props }, ref) => (
    <select className={cn("flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background disabled:cursor-not-allowed disabled:opacity-50", className)} ref={ref} {...props}>
        {children}
    </select>
));
Select.displayName = "Select";

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(({ className, checked, onCheckedChange, ...props }, ref) => (
    <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onCheckedChange(!checked)}
        className={cn(
            'peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ring focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50',
            checked ? 'bg-primary' : 'bg-input',
            className
        )}
        ref={ref}
        {...props}
    >
        <span className={cn('pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform', checked ? 'translate-x-5' : 'translate-x-0')} />
    </button>
));
Switch.displayName = "Switch";

// --- Floating Label Inputs ---
export const FloatingLabelInput: React.FC<FloatingLabelInputProps> = ({ id, label, className, ...props }) => (
    <div className="relative">
        <Input id={id} placeholder=" " className={cn("peer", className)} {...props} />
        <Label htmlFor={id} className="absolute text-sm text-muted-foreground duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-background px-2 left-1 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4">
            {label}
        </Label>
    </div>
);

export const FloatingLabelTextarea: React.FC<FloatingLabelTextareaProps> = ({ id, label, className, ...props }) => (
    <div className="relative">
        <Textarea id={id} placeholder=" " className={cn("peer", className)} {...props} />
        <Label htmlFor={id} className="absolute text-sm text-muted-foreground duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-background px-2 left-1 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4">
            {label}
        </Label>
    </div>
);

// --- Image Upload ---
export const ImageUpload: React.FC<ImageUploadProps> = ({ label, onFileChange, currentImage, shape = 'circle' }) => {
    const [preview, setPreview] = React.useState<string | null>(null);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    React.useEffect(() => {
        setPreview(currentImage || null);
    }, [currentImage]);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
                onFileChange(file);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemove = () => {
        setPreview(null);
        onFileChange(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    return (
        <div>
            <Label>{label}</Label>
            <div className="mt-2 flex items-center space-x-4">
                <div className={cn("relative w-24 h-24 bg-secondary flex items-center justify-center text-muted-foreground overflow-hidden", shape === 'circle' ? 'rounded-full' : 'rounded-lg')}>
                    {preview ? (
                        <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                        <UploadCloud size={32} />
                    )}
                </div>
                <div className="flex flex-col space-y-2">
                    <Button type="button" variant="secondary" size="sm" onClick={() => fileInputRef.current?.click()}>
                        Change
                    </Button>
                    {preview && (
                        <Button type="button" variant="ghost" size="sm" className="text-destructive" onClick={handleRemove}>
                           <Trash2 size={14} className="mr-1" /> Remove
                        </Button>
                    )}
                </div>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept="image/png, image/jpeg, image/webp"
                />
            </div>
        </div>
    );
};


// --- MODALS & DIALOGS ---

// BottomSheet
export const BottomSheet: React.FC<BottomSheetProps> = ({ isOpen, onClose, children, className, fullscreen = false }) => {
    if (!isOpen) return null;

    return (
        <>
            <div
                onClick={onClose}
                className="fixed inset-0 bg-black/60 z-40"
                aria-hidden="true"
            />
            <motion.div
                drag="y"
                // FIX: Replaced onDragEnd with onPanEnd to resolve a TypeScript type conflict
                // with native React drag events. onPanEnd provides the same functionality
                // and arguments for this drag gesture.
                onPanEnd={(event, info) => {
                    if (info.offset.y > 200 || info.velocity.y > 500) {
                        onClose();
                    }
                }}
                dragConstraints={{ top: 0, bottom: 500 }}
                dragElastic={{ top: 0, bottom: 0.5 }}
                className={cn(
                    "fixed bottom-0 left-0 right-0 z-50 bg-card rounded-t-2xl shadow-lg flex flex-col",
                    fullscreen ? "h-screen-dvh" : "h-auto max-h-[90vh]",
                    className
                )}
                style={{ paddingBottom: 'env(safe-area-inset-bottom)' } as React.CSSProperties}
                role="dialog"
                aria-modal="true"
            >
                <div className="mx-auto mt-3 h-1.5 w-12 flex-shrink-0 rounded-full bg-muted cursor-grab" />
                {children}
            </motion.div>
        </>
    );
};

// AlertDialog
export const AlertDialog: React.FC<AlertDialogProps> = ({ isOpen, onClose, onConfirm, title, description, confirmText, isLoading }) => {
    if (!isOpen) return null;

    return (
        <>
            <div onClick={onClose} className="fixed inset-0 bg-black/60 z-40" />
            <div
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-card rounded-xl shadow-lg p-6 w-[90vw] max-w-md"
                role="alertdialog"
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <h2 id="alert-dialog-title" className="text-lg font-semibold">{title}</h2>
                <p id="alert-dialog-description" className="text-sm text-muted-foreground mt-2">{description}</p>
                <div className="flex justify-end space-x-2 mt-6">
                    <Button variant="ghost" onClick={onClose}>Cancel</Button>
                    <Button variant="destructive" onClick={onConfirm} isLoading={isLoading}>{confirmText}</Button>
                </div>
            </div>
        </>
    );
};

// --- Star Rating ---
export const StarRating: React.FC<StarRatingProps> = ({ rating, onRatingChange, size = 20 }) => (
    <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map(star => (
            <button
                key={star}
                type="button"
                onClick={() => onRatingChange?.(star)}
                className={cn("transition-colors", onRatingChange ? "cursor-pointer" : "cursor-default")}
                aria-label={`Rate ${star} stars`}
            >
                <svg width={size} height={size} viewBox="0 0 24 24" className={cn("transition-colors", rating >= star ? "text-yellow-400" : "text-muted-foreground/50")}>
                    <path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
            </button>
        ))}
    </div>
);


// --- Full Screen Loader ---
export const FullScreenLoader = () => (
    <div className="fixed inset-0 bg-background flex items-center justify-center z-50">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
);

// --- Empty State ---
export const EmptyState: React.FC<EmptyStateProps> = ({ illustration, title, description, action }) => (
    <div className="text-center p-8 flex flex-col items-center justify-center h-full">
        <div className="mb-4">{illustration}</div>
        <h3 className="font-bold text-lg">{title}</h3>
        <p className="text-muted-foreground mt-1 max-w-xs">{description}</p>
        {action && <div className="mt-6">{action}</div>}
    </div>
);


// --- Tabs ---
export const Tabs: React.FC<TabsProps> = ({ tabs }) => {
    const [activeTab, setActiveTab] = React.useState(0);
    return (
        <div>
            <div className="border-b border-border overflow-x-auto no-scrollbar">
                <div className="flex space-x-4 px-4">
                    {tabs.map((tab, index) => (
                        <button
                            key={tab.label}
                            onClick={() => setActiveTab(index)}
                            className={cn(
                                "py-3 px-1 text-sm font-medium whitespace-nowrap border-b-2",
                                activeTab === index ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                            )}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>
            <div>
                {tabs[activeTab].content}
            </div>
        </div>
    );
};

// --- Toast ---
export const ToastContainer = () => {
    const toasts = React.useContext(ToastStateContext);

    const icons = {
        success: <CheckCircle className="text-success" />,
        error: <AlertTriangle className="text-destructive" />,
        info: <Info className="text-info" />,
    };

    return (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center space-y-2">
            {toasts.map(toast => (
                <div
                    key={toast.id}
                    className="flex items-center space-x-3 bg-card text-card-foreground rounded-full shadow-lg px-4 py-2 text-sm font-medium border"
                >
                    {icons[toast.type]}
                    <span>{toast.message}</span>
                </div>
            ))}
        </div>
    );
};