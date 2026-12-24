import type { SVGProps } from 'react';

interface ColumnsHorizontalIconProps extends SVGProps<SVGSVGElement> {
    isFilled?: boolean;
}

export const ColumnsHorizontalIcon = ({ isFilled = false, ...props }: ColumnsHorizontalIconProps) => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        {isFilled ? <rect x="3.6" y="9" width="10.8" height="5.4" rx="0.83" fill="currentColor" /> : null}
        <path
            d="M5.06 14.44h7.88c.83 0 1.5-.67 1.5-1.5V5.06c0-.83-.67-1.5-1.5-1.5H5.06c-.83 0-1.5.67-1.5 1.5v7.88c0 .83.67 1.5 1.5 1.5Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
        <path
            d="M14.25 9H3.75"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
    </svg>
);
