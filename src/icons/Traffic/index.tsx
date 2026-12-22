import type { SVGProps } from 'react';

export const TrafficUp = (props: SVGProps<SVGSVGElement>) => (
    <svg width="30" height="50" viewBox="0 0 30 50" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path
            d="M15 2 1.5 16H9.5v18h11V16h8L15 2Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
        <path
            d="M9.5 39h11M9.5 43.5h11M9.5 48h11"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
    </svg>
);

export const TrafficDown = (props: SVGProps<SVGSVGElement>) => (
    <svg width="30" height="50" viewBox="0 0 30 50" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path
            d="M15 48 1.5 34H9.5V16h11v18h8L15 48Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
        <path
            d="M9.5 11h11M9.5 6.5h11M9.5 2h11"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
    </svg>
);
