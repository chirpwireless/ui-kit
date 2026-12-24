import { DialogProps } from '@mui/material';
import { ReactNode } from 'react';

import type { StatusIconType } from '../StatusIcon';

/** `status` 320 px, `list` 400 px (a list or a keypad), `content` 520 px (fields or a summary), `editor` 650 px */
export type ModalSize = 'status' | 'list' | 'content' | 'editor';

export interface BaseModalProps extends Omit<DialogProps, 'title' | 'onClose'> {
    title: string;
    subtitle?: string;
    size?: ModalSize;
    /** The status icon over the title */
    status?: StatusIconType;
    /** Any other icon over the title; `status` wins */
    icon?: ReactNode;
    /** The text of the window, under the title */
    text?: ReactNode;
    primaryButtonText?: string;
    secondaryButtonText?: string;
    onPrimaryAction?: () => void;
    onSecondaryAction?: () => void;
    children?: ReactNode;
    /** Stands in place of the two buttons; `null` is for a window with no buttons or with buttons in its content */
    actions?: ReactNode;
    /** Overrides the width of `size` */
    customMaxWidth?: string | number;
    disabledPrimaryButton?: boolean;
    isLoading?: boolean;
    /** The action destroys something: the confirm button gets the alert fill, the cancel button is tertiary */
    isDestructive?: boolean;
    /** Escape and the button of `onClose` ask before they drop it; the button of `onSecondaryAction` is an answer already */
    hasUnsavedInput?: boolean;
    activeStep?: number;
    steps?: number[];
    /** Adds a Cancel button, unless there is `onSecondaryAction` or an enabled main button with this same function */
    onClose?: () => void;
    onBack?: () => void;
}
