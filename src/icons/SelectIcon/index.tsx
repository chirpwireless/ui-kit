import type { SVGProps } from 'react';

export const SelectIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg
        className="select-icon"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M6 8 10 12 14 8"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
    </svg>
);
