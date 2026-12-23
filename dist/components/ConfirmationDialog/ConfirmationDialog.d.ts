import { SxProps } from '@mui/material';
import { PropsWithChildren, ReactNode } from 'react';
type Props = {
    isOpen: boolean;
    title?: string;
    subTitle?: string;
    icon?: ReactNode;
    disabled?: boolean;
    confirmButtonText?: string;
    cancelButtonText?: string;
    onConfirm(): void;
    onCancel(): void;
    isLoading?: boolean;
    /** The action destroys something: the confirm button gets the alert fill, the cancel button is tertiary */
    isDestructive?: boolean;
    hideCancelButton?: boolean;
    sx?: SxProps;
} & PropsWithChildren;
export declare const ConfirmationDialog: React.FC<Props>;
export {};
