import type { SVGProps } from 'react';

export const DatabaseIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="8" cy="4.67" rx="4.83" ry="1.5" vectorEffect="non-scaling-stroke" />
            <path d="M12.83 8c0 .74-2.25 1.5-4.83 1.5S3.17 8.74 3.17 8" vectorEffect="non-scaling-stroke" />
            <path
                d="M12.83 4.67v6.66c0 .74-2.25 1.5-4.83 1.5s-4.83-.76-4.83-1.5V4.67"
                vectorEffect="non-scaling-stroke"
            />
        </g>
    </svg>
);
