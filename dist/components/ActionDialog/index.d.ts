import { SxProps, Theme } from '@mui/material';
import { ReactNode } from 'react';
import { StatusIconType } from '../StatusIcon';
type Props = {
    isOpen: boolean;
    title: string;
    description?: string;
    /** Content between the title and `description` */
    nodeDescription?: ReactNode | ReactNode[];
    buttonText: string;
    sx?: SxProps<Theme>;
    /** The status icon over the title */
    status?: StatusIconType;
    /** Any other icon in its place */
    icon?: ReactNode;
    onApply(): void;
    /** Adds a Close button beside the main one */
    onClose?(): void;
    isLoading?: boolean;
};
export declare const ActionDialog: React.FC<Props>;
export {};
