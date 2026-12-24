import { SxProps, Theme } from '@mui/material';
import { ReactNode } from 'react';
import { ButtonProps } from '../Button';
import * as S from './style';
export type { InlineAlertTone } from './style';
export type InlineAlertAction = {
    label: string;
} & Omit<ButtonProps, 'size' | 'variant' | 'children'>;
export interface InlineAlertProps {
    title: string;
    /** `warning` — needs attention, `alert` — something failed, `neutral` — news, an offer or a hint */
    tone?: S.InlineAlertTone;
    children?: ReactNode;
    /** The main button; takes the props of `Button`, such as `onClick` or `disabled` */
    action?: InlineAlertAction;
    /** The text button before the main one */
    secondaryAction?: InlineAlertAction;
    /** Replaces the icon of the tone; `null` leaves the notice without an icon */
    icon?: ReactNode;
    sx?: SxProps<Theme>;
}
/** A notice in the flow of the page, above the content it is about. For a message over the page use `Notification`. */
export declare const InlineAlert: ({ title, tone, children, action, secondaryAction, icon, sx, }: InlineAlertProps) => import('react').JSX.Element;
