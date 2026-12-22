import { type SxProps, type Theme, Typography } from '@mui/material';
import type { ReactNode } from 'react';

import { Info, WarningTriangleIcon } from '../../icons';
import { Button, type ButtonProps } from '../Button';

import * as S from './style';

export type { InlineAlertTone } from './style';

export type InlineAlertAction = { label: string } & Omit<ButtonProps, 'size' | 'variant' | 'children'>;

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

const TONE_ICON: Record<S.InlineAlertTone, ReactNode> = {
    warning: <WarningTriangleIcon aria-hidden />,
    alert: <WarningTriangleIcon aria-hidden />,
    neutral: <Info aria-hidden />,
};

const ActionButton = ({ action, variant }: { action: InlineAlertAction; variant: 'primary' | 'text' }) => {
    const { label, ...props } = action;

    return (
        <Button type="button" {...props} size="small" variant={variant}>
            {label}
        </Button>
    );
};

/** A notice in the flow of the page, above the content it is about. For a message over the page use `Notification`. */
export const InlineAlert = ({
    title,
    tone = 'warning',
    children,
    action,
    secondaryAction,
    icon = TONE_ICON[tone],
    sx,
}: InlineAlertProps) => (
    <S.Alert role={tone === 'alert' ? 'alert' : 'status'} tone={tone} sx={sx}>
        {icon ? <S.Icon tone={tone}>{icon}</S.Icon> : null}

        <S.Content>
            <Typography variant="subtitle1" component="p" sx={{ color: 'inherit' }}>
                {title}
            </Typography>
            {children ? (
                <Typography variant="body1" component="div" sx={{ color: 'inherit' }}>
                    {children}
                </Typography>
            ) : null}
        </S.Content>

        {action || secondaryAction ? (
            <S.Actions>
                {secondaryAction ? <ActionButton action={secondaryAction} variant="text" /> : null}
                {action ? <ActionButton action={action} variant="primary" /> : null}
            </S.Actions>
        ) : null}
    </S.Alert>
);
