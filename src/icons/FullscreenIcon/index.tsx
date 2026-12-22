import type { SVGProps } from 'react';

export const FullscreenIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
        <g opacity="0.6">
            <path
                d="M21 9V3H15"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
            />
            <path
                d="M3 15V21H9"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
            />
            <path
                d="M21 3L13.5 10.5"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
            />
            <path
                d="M10.5 13.5L3 21"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
            />
        </g>
    </svg>
);
