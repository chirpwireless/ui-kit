export interface DeviceStatusProps {
    isOnline: boolean;
    /** The status in words: `Online`, `Last seen 2 days ago` */
    label: string;
    /** Battery charge in percent; leave it out for a device on mains power */
    charge?: number;
    /** For a narrow table cell: the label moves to the tooltip and the accessible name */
    isIconOnly?: boolean;
}
/** Whether a device is in touch and how much battery it has left. */
export declare const DeviceStatus: ({ isOnline, label, charge, isIconOnly }: DeviceStatusProps) => import('react').JSX.Element;
