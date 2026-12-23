import type { SVGProps } from 'react';

const line = {
    stroke: 'currentColor',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    vectorEffect: 'non-scaling-stroke',
} as const;

export const DiamondGlyph = (props: SVGProps<SVGSVGElement>) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" overflow="visible" {...props}>
        <path
            d="M9.36 1.09 1.09 9.36C-.36 10.82-.36 13.18 1.09 14.64L9.36 22.91C10.82 24.36 13.18 24.36 14.64 22.91L22.91 14.64C24.36 13.18 24.36 10.82 22.91 9.36L14.64 1.09C13.18-.36 10.82-.36 9.36 1.09Z"
            {...line}
        />
        <circle cx="12" cy="16" r="1" fill="currentColor" />
        <path d="M12 6.29V12" {...line} />
    </svg>
);

export const NoEntryGlyph = (props: SVGProps<SVGSVGElement>) => (
    <svg width="40" height="40" viewBox="0 0 20 20" fill="none" {...props}>
        <circle cx="10" cy="10" r="7.5" {...line} />
        <path d="M6.5 10H13.5" {...line} />
    </svg>
);
