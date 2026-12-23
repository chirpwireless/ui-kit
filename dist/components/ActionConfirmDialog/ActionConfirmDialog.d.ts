import { SxProps } from '@mui/material';
import { FC, PropsWithChildren, ReactNode } from 'react';
import { ButtonDirection } from '../ModalWindow';
interface Props extends PropsWithChildren {
    isOpen: boolean;
    subTitle: string;
    onCancel(): void;
    onConfirm(): void;
    /** Leaves the window; without `cancelButtonText` it gets a button of its own */
    onClose?(): void;
    icon?: ReactNode;
    title: string | ReactNode;
    confirmButtonText?: string;
    cancelButtonText?: string;
    buttonDirection?: ButtonDirection;
    cancelButtonVariant?: 'primary' | 'secondary';
    confirmButtonVariant?: 'primary' | 'secondary';
    isLoading?: boolean;
    /** Alert fill on the confirm button and a tertiary cancel; overrides the button variants */
    isDestructive?: boolean;
    sx?: SxProps;
    'data-automationid'?: string;
    confirmAutomationId?: string;
    cancelAutomationId?: string;
}
export declare const ActionConfirmDialog: FC<Props>;
export {};
