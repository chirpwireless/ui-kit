import { DialogProps } from '@mui/material';
import { ReactNode } from 'react';

export interface BaseModalProps extends Omit<DialogProps, 'title' | 'onClose'> {
    title: string;
    subtitle?: string;
    primaryButtonText?: string;
    secondaryButtonText?: string;
    onPrimaryAction?: () => void;
    onSecondaryAction?: () => void;
    children?: ReactNode;
    customMaxWidth?: string | number;
    disabledPrimaryButton?: boolean;
    isLoading?: boolean;
    // Escape and the close icon ask before they drop it; the cancel button is an answer already.
    hasUnsavedInput?: boolean;
    activeStep?: number;
    steps?: number[];
    onClose?: () => void;
    onBack?: () => void;
}
