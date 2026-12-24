import type { SVGProps } from 'react';

import { RtlMirroredSvg } from '../RtlMirroredSvg';

export const ArrowForwardIcon = (props: SVGProps<SVGSVGElement>) => (
    <RtlMirroredSvg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M2.5 8h11M9 3.5 13.5 8 9 12.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
    </RtlMirroredSvg>
);
