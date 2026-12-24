interface ZipperProps {
    color?: string;
}

export const Zipper = ({ color }: ZipperProps) => (
    <svg width="6" height="10" viewBox="0 0 6 10" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M3.7.6.4 5.65h2.75L2.3 9.4 5.6 4.5H2.9L3.7.6Z"
            stroke={color || 'currentColor'}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
    </svg>
);
