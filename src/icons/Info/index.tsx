import type { SVGProps } from 'react';

export const Info = (props: SVGProps<SVGSVGElement>) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path
            d="M10 10v3"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
        <circle cx="10" cy="7.5" r="0.75" fill="currentColor" />
        <circle cx="10" cy="10" r="6.04" stroke="currentColor" vectorEffect="non-scaling-stroke" />
    </svg>
);
