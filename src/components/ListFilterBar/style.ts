import { alpha, Box, MenuItem, styled } from '@mui/material';

import { CurrentTheme } from '../../styles/constants';
import { chirpPalette } from '../../theme/palette';

import {
    CLOSE_ICON,
    MENU_MIN_WIDTH,
    OPTION_HEIGHT,
    OPTIONS_MAX_HEIGHT,
    PHRASE_HEIGHT,
    PHRASE_MAX_WIDTH,
    SMALL_ICON,
} from './sizes';

// A phrase is a neutral surface with a line, so a pressed chip stays the only accent of the header.
export const Phrase = styled(Box, { shouldForwardProp: (prop) => prop !== 'isUnavailable' })<{
    isUnavailable: boolean;
}>(({ theme, isUnavailable }) => {
    const palette = chirpPalette(theme);
    const surface = theme.palette.mode === CurrentTheme.Dark ? palette.neutral.grey1 : palette.neutral.white;

    return {
        display: 'inline-flex',
        alignItems: 'center',
        maxWidth: `min(100%, ${theme.spacing(PHRASE_MAX_WIDTH)})`,
        minHeight: theme.spacing(PHRASE_HEIGHT),
        borderRadius: theme.spacing(1.5),
        border: '1px solid',
        borderColor: isUnavailable ? palette.alerts.warning : palette.borders.secondary,
        backgroundColor: isUnavailable ? alpha(palette.alerts.warning, 0.1) : surface,
        color: palette.neutral.primary,
        overflow: 'hidden',
        '& .Mui-focusVisible': {
            outline: `${theme.spacing(0.5)} solid ${palette.primaryColors.accent}`,
            outlineOffset: theme.spacing(-0.5),
            borderRadius: 'inherit',
        },
    };
});

export const FieldMenuItem = styled(MenuItem)(({ theme }) => ({
    minWidth: theme.spacing(MENU_MIN_WIDTH),
    minHeight: theme.spacing(OPTION_HEIGHT),
    justifyContent: 'space-between',
    gap: theme.spacing(2),
    borderRadius: theme.spacing(2),
}));

export const OptionRow = styled('label')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    minHeight: theme.spacing(OPTION_HEIGHT),
    cursor: 'pointer',
}));

export const OptionList = styled('div')(({ theme }) => ({
    maxHeight: theme.spacing(OPTIONS_MAX_HEIGHT),
    overflowY: 'auto',
}));

export const SmallIcon = styled('span')(({ theme }) => ({
    display: 'inline-flex',
    '& svg': { width: theme.spacing(SMALL_ICON), height: theme.spacing(SMALL_ICON) },
}));

export const CloseIconBox = styled('span')(({ theme }) => ({
    display: 'inline-flex',
    '& svg': { width: theme.spacing(CLOSE_ICON), height: theme.spacing(CLOSE_ICON) },
}));
