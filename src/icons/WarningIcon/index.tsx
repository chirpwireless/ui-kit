import type { SVGProps } from 'react';

export const WarningIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="11" cy="11" r="9.5" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        <path
            d="M11 6.5v5.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
        <circle cx="11" cy="15" r="0.9" fill="currentColor" />
    </svg>
);
