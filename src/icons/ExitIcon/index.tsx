import type { SVGProps } from 'react';

export const ExitIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
        <path d="M9 7V3H21.5V21H9V17" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        <path d="M15 12H3M3 12L6 9M3 12L6 15" stroke="currentColor" vectorEffect="non-scaling-stroke" />
    </svg>
);
