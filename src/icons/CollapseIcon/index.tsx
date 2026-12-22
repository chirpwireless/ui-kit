import type { SVGProps } from 'react';

export const CollapseIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
        <path d="M19 14L12 7L5 14" stroke="currentColor" strokeLinejoin="bevel" vectorEffect="non-scaling-stroke" />
        <path d="M15 17L12 14L9 17" stroke="currentColor" strokeLinejoin="bevel" vectorEffect="non-scaling-stroke" />
    </svg>
);
