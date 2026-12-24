import type { SVGProps } from 'react';

export const SubLocationTagIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle
            cx="6"
            cy="6"
            r="5.5"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            vectorEffect="non-scaling-stroke"
        />
        <circle cx="6" cy="6" r="1" fill="currentColor" />
    </svg>
);
