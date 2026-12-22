import type { SVGProps } from 'react';

export const TrafficUp = (props: SVGProps<SVGSVGElement>) => (
    <svg width="30" height="50" viewBox="0 0 30 50" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path
            d="M15 1 1 15.5h8.5V35h11V15.5H29L15 1Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
        <path
            d="M9.5 40h11M9.5 44.5h11M9.5 49h11"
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
            d="M15 49 1 34.5h8.5V15h11v19.5H29L15 49Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
        <path
            d="M9.5 10h11M9.5 5.5h11M9.5 1h11"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
    </svg>
);
