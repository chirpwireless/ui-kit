import { Box, Drawer, Popover, Stack, type Theme, useMediaQuery } from '@mui/material';
import { type ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { CloseIcon } from '../../../icons';
import { chirpPalette } from '../../../theme/palette';
import { IconButton } from '../../IconButton';

import { CLOSE_ICON, EDITOR_WIDTH, TOUCH_TARGET } from '../sizes';
import * as S from '../style';

type Props = {
    anchor: HTMLElement;
    title: string;
    /** A list of fields is as wide as its words; a form has a width of its own. */
    variant: 'menu' | 'form';
    children: ReactNode;
    onClose(): void;
};

/** A popover at the button; a sheet at the bottom of a narrow screen. The caller returns the focus. */
export const FilterOverlay = ({ anchor, title, variant, children, onClose }: Props) => {
    const { t } = useTranslation('uiKit', { keyPrefix: 'ListFilterBar' });
    const isNarrowNow = useMediaQuery((theme: Theme) => theme.breakpoints.down('md'));
    // The other shape would be another editor, without what the person has ticked in this one.
    const [isNarrow] = useState(isNarrowNow);
    const dialog = { role: 'dialog', 'aria-label': title } as const;

    if (isNarrow) {
        return (
            <Drawer
                open
                anchor="bottom"
                disableRestoreFocus
                onClose={onClose}
                slotProps={{
                    paper: {
                        ...dialog,
                        sx: (theme) => ({
                            padding: theme.spacing(4),
                            gap: theme.spacing(3),
                            borderStartStartRadius: theme.spacing(3),
                            borderStartEndRadius: theme.spacing(3),
                        }),
                    },
                }}
            >
                <Stack direction="row" sx={{ justifyContent: 'flex-end' }}>
                    <IconButton
                        aria-label={t('Close')}
                        onClick={onClose}
                        // A finger gets more room than the icon takes in the layout.
                        sx={(theme) => ({
                            width: theme.spacing(TOUCH_TARGET),
                            height: theme.spacing(TOUCH_TARGET),
                            margin: theme.spacing((CLOSE_ICON - TOUCH_TARGET) / 2),
                        })}
                    >
                        <S.CloseIconBox>
                            <CloseIcon />
                        </S.CloseIconBox>
                    </IconButton>
                </Stack>
                {children}
            </Drawer>
        );
    }

    return (
        <Popover
            open
            anchorEl={anchor}
            disableRestoreFocus
            onClose={onClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
            transformOrigin={{ vertical: 'top', horizontal: 'left' }}
            slotProps={{
                paper: {
                    ...dialog,
                    sx: (theme) => ({
                        marginTop: theme.spacing(1),
                        padding: theme.spacing(variant === 'form' ? 4 : 2),
                        borderRadius: theme.spacing(3),
                        border: `1px solid ${chirpPalette(theme).borders.primary}`,
                        boxShadow: chirpPalette(theme).elevation.selector,
                    }),
                },
            }}
        >
            <Box sx={{ width: (theme) => (variant === 'form' ? theme.spacing(EDITOR_WIDTH) : 'auto') }}>{children}</Box>
        </Popover>
    );
};
