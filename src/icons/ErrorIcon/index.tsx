import type { SVGProps } from 'react';

export const ErrorIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg width="32" height="33" viewBox="0 0 32 33" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="16" cy="16.5" r="14" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        <path
            d="M16 10v8"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
        <circle cx="16" cy="22" r="1.25" fill="currentColor" />
    </svg>
);
