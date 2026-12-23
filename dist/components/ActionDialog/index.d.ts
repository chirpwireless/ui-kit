import { SxProps, Theme } from '@mui/material';
import { ReactNode } from 'react';
type Props = {
    isOpen: boolean;
    title: string;
    description?: string;
    /** Content between the title and `description` */
    nodeDescription?: ReactNode | ReactNode[];
    buttonText: string;
    sx?: SxProps<Theme>;
    /** Replaces the success status over the title */
    icon?: ReactNode;
    onApply(): void;
    /** Adds a Close button beside the main one */
    onClose?(): void;
    isLoading?: boolean;
};
export declare const ActionDialog: React.FC<Props>;
export {};
