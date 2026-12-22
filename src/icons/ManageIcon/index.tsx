import type { SVGProps } from 'react';

export const ManageIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" {...props}>
        <path
            d="M10 2.5l2.2 2.2h3.1v3.1L17.5 10l-2.2 2.2v3.1h-3.1L10 17.5l-2.2-2.2H4.7v-3.1L2.5 10l2.2-2.2V4.7h3.1L10 2.5Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
        <rect
            x="10"
            y="7.5"
            width="3.53553"
            height="3.53553"
            transform="rotate(45 10 7.5)"
            stroke="currentColor"
            vectorEffect="non-scaling-stroke"
        />
    </svg>
);
