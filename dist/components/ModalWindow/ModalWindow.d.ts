import { DialogProps } from '@mui/material';
import { ReactNode } from 'react';
import * as S from './style';
export interface ModalWindowProps extends Omit<DialogProps, 'title' | 'onClose'> {
    title?: ReactNode;
    subtitle?: string;
    /** The text of the window, 12 px under the title */
    text?: ReactNode;
    icon?: ReactNode;
    /** Stands over the title, such as a stepper */
    header?: ReactNode;
    width: string | number;
    actions?: ReactNode;
    buttonDirection?: S.ButtonDirection;
}
/** The one surface of the kit's windows: grey, 24 px padding, no frame, shadow or cross; a bottom sheet below `md`. */
export declare const ModalWindow: ({ title, subtitle, text, icon, header, width, actions, buttonDirection, children, ...dialogProps }: ModalWindowProps) => import('react').JSX.Element;
