interface EnergyProps {
    color?: string;
}

export const EnergyIcon = ({ color = 'currentColor' }: EnergyProps) => (
    <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M12.4998 23.0767C18.6174 23.0767 23.5767 18.1174 23.5767 11.9998C23.5767 5.88216 18.6174 0.922852 12.4998 0.922852C6.38216 0.922852 1.42285 5.88216 1.42285 11.9998C1.42285 18.1174 6.38216 23.0767 12.4998 23.0767Z"
            stroke={color}
            vectorEffect="non-scaling-stroke"
        />
        <path
            d="M13.3 4.7 8 13.65h3.2l-.8 5.65 5.7-8.95h-3.25l.45-5.65Z"
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
        />
    </svg>
);
