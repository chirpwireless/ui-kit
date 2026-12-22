import type { SVGProps } from 'react';

export const TargetIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" {...props}>
        <path d="M10 1.25L10 3.75" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        <path d="M18.75 10L16.25 10" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        <path d="M10 16.25L10 18.75" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        <path d="M3.75 10L1.25 10" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        <circle cx="10.0002" cy="10.0002" r="6.04167" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        <circle cx="10.0002" cy="10.0002" r="1.66667" fill="currentColor" />
    </svg>
);
