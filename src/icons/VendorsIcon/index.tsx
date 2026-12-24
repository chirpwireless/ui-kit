import type { SVGProps } from 'react';

export const VendorsIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path
            d="M6.7 18H4.15C2.7 18 2 17.3 2 15.85V4.15C2 2.7 2.7 2 4.15 2h4.3c1.45 0 2.15.7 2.15 2.15V6"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
        <rect
            x="6.7"
            y="6"
            width="10.67"
            height="16"
            rx="2.2"
            stroke="currentColor"
            vectorEffect="non-scaling-stroke"
        />
        <path
            d="M17.37 18h2.48c1.45 0 2.15-.7 2.15-2.15V4.15C22 2.7 21.3 2 19.85 2h-4.3c-1.45 0-2.15.7-2.15 2.15V6"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
        <path
            d="M10 11h4M10 14h4M12 22v-3"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
    </svg>
);
