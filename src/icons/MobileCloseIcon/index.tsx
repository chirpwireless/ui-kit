import type { SVGProps } from 'react';

export const MobileCloseIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="12" cy="12" r="10.5" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        <path
            d="M8 8l8 8M16 8l-8 8"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
    </svg>
);
