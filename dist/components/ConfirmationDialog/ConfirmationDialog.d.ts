import { SxProps, Theme } from '@mui/material';
import { PropsWithChildren, ReactNode } from 'react';
import { StatusIconType } from '../StatusIcon';
type Props = {
    isOpen: boolean;
    title?: string;
    subTitle?: string;
    /** The status icon over the title */
    status?: StatusIconType;
    /** Any other glyph in the same circle; `status` wins */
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
    sx?: SxProps<Theme>;
} & PropsWithChildren;
/** Asks before an action, 320 px: `StatusModal` with the props the product already uses. */
export declare const ConfirmationDialog: React.FC<Props>;
export {};
