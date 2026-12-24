interface SendIconIconProps {
    color?: string;
    height?: number;
    width?: number;
}

export const SendIcon: React.FC<SendIconIconProps> = ({ width, height, color }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width ?? '20'}
        height={height ?? '20'}
        viewBox="0 0 16 16"
        fill="none"
    >
        <path
            d="M8 2.25 12.5 13.25 8 10.75 3.5 13.25Z"
            stroke={color ?? 'currentColor'}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
    </svg>
);
