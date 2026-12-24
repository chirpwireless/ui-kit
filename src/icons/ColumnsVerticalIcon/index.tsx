import type { SVGProps } from 'react';

import { RtlMirroredSvg } from '../RtlMirroredSvg';

interface ColumnsVerticalIconProps extends SVGProps<SVGSVGElement> {
    isFilled?: boolean;
}

export const ColumnsVerticalIcon = ({ isFilled = false, ...props }: ColumnsVerticalIconProps) => (
    <RtlMirroredSvg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        {isFilled ? <rect x="9.9" y="3.6" width="4.5" height="10.8" rx="0.83" fill="currentColor" /> : null}
        <path
            d="M5.06 14.44h7.88c.83 0 1.5-.67 1.5-1.5V5.06c0-.83-.67-1.5-1.5-1.5H5.06c-.83 0-1.5.67-1.5 1.5v7.88c0 .83.67 1.5 1.5 1.5Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
        <path
            d="M9.9 3.75v10.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
    </RtlMirroredSvg>
);
