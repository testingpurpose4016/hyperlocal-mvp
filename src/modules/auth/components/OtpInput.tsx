/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import * as React from 'react';
import { cn } from '../../../shared/components';

export const OtpInput = React.forwardRef<HTMLInputElement, { length: number; value: string; onChange: (value: string) => void; }>(({ length, value, onChange }, ref) => {
    const inputsRef = React.useRef<(HTMLInputElement | null)[]>([]);

    React.useEffect(() => {
        inputsRef.current = inputsRef.current.slice(0, length);
    }, [length]);
    
    React.useImperativeHandle(ref, () => inputsRef.current[0]!);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        const targetValue = e.target.value.replace(/[^0-9]/g, ''); // Ensure only digits
        const newOtp = value.split('');
        newOtp[index] = targetValue.slice(-1);
        onChange(newOtp.join(''));

        if (targetValue && index < length - 1) {
            inputsRef.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === 'Backspace' && !value[index] && index > 0) {
            inputsRef.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text').trim().slice(0, length);
        if (/^\d+$/.test(pastedData)) {
            onChange(pastedData);
            const nextFocusIndex = Math.min(pastedData.length, length - 1);
            inputsRef.current[nextFocusIndex]?.focus();
        }
    };

    return (
        <div className="flex justify-center space-x-2" onPaste={handlePaste}>
            {Array.from({ length }).map((_, index) => (
                <div key={index}>
                    <input
                        ref={(el) => { inputsRef.current[index] = el; }}
                        type="tel"
                        inputMode="numeric"
                        value={value[index] || ''}
                        onChange={(e) => handleChange(e, index)}
                        onKeyDown={(e) => handleKeyDown(e, index)}
                        className={cn(
                            "flex h-14 w-12 rounded-lg border-2 bg-background p-0 text-center text-2xl font-bold ring-offset-background transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
                            value[index] ? "border-primary" : "border-input"
                        )}
                        maxLength={1}
                        autoComplete="one-time-code"
                    />
                </div>
            ))}
        </div>
    );
});
OtpInput.displayName = 'OtpInput';