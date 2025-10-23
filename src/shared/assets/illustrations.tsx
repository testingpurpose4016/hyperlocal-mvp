import React from 'react';
import { cn } from '../components';

export const NoSearchResultsIllustration = ({ className }: { className?: string }) => (
    <svg 
        viewBox="0 0 160 120" 
        className={cn("w-40 h-auto", className)}
        aria-hidden="true"
        focusable="false"
    >
        <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {/* Box */}
            <path d="M40 50 L40 90 L100 90 L100 50 Z" />
            <path d="M40 50 L70 30 L130 30 L100 50" />
            <path d="M70 30 L70 70" />
            <path d="M100 90 L130 70 L130 30" />
            {/* Magnifying Glass */}
            <circle cx="115" cy="45" r="12" />
            <path d="M125 55 L135 65" />
        </g>
        {/* Empty state dots in box */}
        <circle cx="55" cy="75" r="1.5" fill="currentColor" opacity="0.5"/>
        <circle cx="70" cy="70" r="1.5" fill="currentColor" opacity="0.5"/>
        <circle cx="85" cy="75" r="1.5" fill="currentColor" opacity="0.5"/>
    </svg>
);

export const NoListingsIllustration = ({ className }: { className?: string }) => (
    <svg 
        viewBox="0 0 160 120"
        className={cn("w-40 h-auto", className)}
        aria-hidden="true"
        focusable="false"
    >
        <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {/* Clipboard */}
            <path d="M60 20 H100 A 5 5 0 0 1 105 25 V 35 H55 V 25 A 5 5 0 0 1 60 20 Z" />
            <rect x="40" y="35" width="80" height="70" rx="5" />
            {/* Lines on clipboard */}
            <line x1="55" y1="55" x2="105" y2="55" />
            <line x1="55" y1="70" x2="105" y2="70" />
            <line x1="55" y1="85" x2="90" y2="85" />
        </g>
         {/* Question Mark */}
        <text 
            x="110" 
            y="50" 
            fontFamily="sans-serif"
            fontSize="30"
            fontWeight="bold"
            fill="currentColor"
            textAnchor="middle"
            transform="rotate(15 110 50)"
            opacity="0.6"
        >?</text>
    </svg>
);