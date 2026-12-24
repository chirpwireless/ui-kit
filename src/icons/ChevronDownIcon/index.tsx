import type { FC, SVGProps } from 'react';

export const ChevronDownIcon: FC<SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" {...props}>
        <path
            d="M15 7.5L10 12.5L5 7.5"
            stroke="currentColor"
            strokeLinejoin="bevel"
            vectorEffect="non-scaling-stroke"
        />
    </svg>
);
