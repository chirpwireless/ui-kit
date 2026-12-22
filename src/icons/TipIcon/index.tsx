import type { SVGProps } from 'react';

export const TipIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path
            d="M12 12v4"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
        <circle cx="12" cy="9" r="0.9" fill="currentColor" />
        <circle cx="12" cy="12" r="10.25" stroke="currentColor" vectorEffect="non-scaling-stroke" />
    </svg>
);
