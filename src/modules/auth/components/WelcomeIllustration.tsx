/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import * as React from 'react';

export const WelcomeIllustration = () => (
    <svg width="80" height="80" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary mx-auto mb-6">
        <rect x="26" y="52" width="76" height="58" rx="6" fill="hsl(var(--primary) / 0.1)" />
        <path d="M54 110V74H74V110" stroke="hsl(var(--primary))" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M26 110H102" stroke="hsl(var(--primary))" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M42 52V26C42 22.6863 44.6863 20 48 20H80C83.3137 20 86 22.6863 86 26V52" stroke="hsl(var(--primary))" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="64" cy="36" r="6" fill="hsl(var(--primary))" />
        <circle cx="34" cy="24" r="4" fill="hsl(var(--primary) / 0.5)" />
        <circle cx="94" cy="48" r="3" fill="hsl(var(--primary) / 0.5)" />
    </svg>
);