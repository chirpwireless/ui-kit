import { type DialogProps, Typography } from '@mui/material';
import { type ReactNode, useId } from 'react';

import { chirpPalette } from '../../theme/palette';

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
export const ModalWindow = ({
    title,
    subtitle,
    text,
    icon,
    header,
    width,
    actions,
    buttonDirection = 'row',
    children,
    ...dialogProps
}: ModalWindowProps) => {
    const id = useId();
    const hasHeader = Boolean(header || title || subtitle || text);
    const describedBy = [subtitle && `${id}-subtitle`, text && `${id}-text`].filter(Boolean).join(' ');

    return (
        <S.Dialog
            width={width}
            aria-labelledby={title ? `${id}-title` : undefined}
            aria-describedby={describedBy || undefined}
            slotProps={{
                backdrop: {
                    sx: {
                        backdropFilter: 'blur(8px)',
                        background: (theme) => chirpPalette(theme).borders.primary,
                    },
                },
            }}
            {...dialogProps}
        >
            <S.Column>
                {icon ? <S.Icon>{icon}</S.Icon> : null}

                {hasHeader ? (
                    <S.Header>
                        {header || title || subtitle ? (
                            <S.Titles>
                                {header}
                                {title ? (
                                    <Typography
                                        id={`${id}-title`}
                                        variant="subtitle1"
                                        component="h2"
                                        sx={{ color: 'neutral.primary' }}
                                    >
                                        {title}
                                    </Typography>
                                ) : null}
                                {subtitle ? (
                                    <Typography
                                        id={`${id}-subtitle`}
                                        variant="caption"
                                        component="p"
                                        sx={{ color: 'neutral.grey5' }}
                                    >
                                        {subtitle}
                                    </Typography>
                                ) : null}
                            </S.Titles>
                        ) : null}
                        {text ? (
                            <Typography
                                id={`${id}-text`}
                                variant="body1"
                                component="div"
                                sx={{ color: 'neutral.grey5', whiteSpace: 'pre-line' }}
                            >
                                {text}
                            </Typography>
                        ) : null}
                    </S.Header>
                ) : null}

                {children}

                {actions ? <S.Actions direction={buttonDirection}>{actions}</S.Actions> : null}
            </S.Column>
        </S.Dialog>
    );
};
