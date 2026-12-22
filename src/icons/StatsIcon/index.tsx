import type { SVGProps } from 'react';

export const StatsIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="3.125" cy="14.583" r="1.25" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        <circle cx="7.292" cy="7.083" r="1.25" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        <circle cx="13.125" cy="12.083" r="1.25" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        <circle cx="16.875" cy="6.25" r="1.25" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        <path
            d="M3.73 13.49L6.68 8.18M8.24 7.90L12.18 11.27M13.80 11.03L16.20 7.30"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
    </svg>
);
