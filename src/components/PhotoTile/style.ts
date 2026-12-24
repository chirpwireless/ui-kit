import { alpha, Box, styled } from '@mui/material';

import { CurrentTheme } from '../../styles/constants';
import { chirpPalette } from '../../theme/palette';
import { DangerIconButton } from '../Button';

export const Tile = styled(Box)(({ theme }) => ({
    position: 'relative',
    overflow: 'hidden',
    borderRadius: '8px',
    backgroundColor: chirpPalette(theme).neutral.grey2,
}));

// The picture lays its skeleton above everything around it: here it stays under the veil and the button
export const Picture = styled(Box)({
    isolation: 'isolate',
    height: '100%',
});

export const Veil = styled(Box)(({ theme }) => {
    const { neutral } = chirpPalette(theme);

    return {
        position: 'absolute',
        inset: 0,
        display: 'grid',
        placeItems: 'center',
        backgroundColor: alpha(theme.palette.mode === CurrentTheme.Dark ? neutral.grey1 : neutral.white, 0.7),
        color: neutral.primary,
    };
});

export const Corner = styled(Box)({
    position: 'absolute',
    insetInlineEnd: '8px',
    bottom: '8px',
});

export const RemoveButton = styled(DangerIconButton, { shouldForwardProp: (prop) => prop !== 'isCancel' })<{
    isCancel: boolean;
}>(({ theme, isCancel }) => {
    const { neutral } = chirpPalette(theme);

    return {
        // Opaque: a wash or a bare icon is lost on a dark photo
        '&, &:hover, &:active': {
            background: theme.palette.mode === CurrentTheme.Dark ? neutral.grey1 : neutral.white,
            ...(isCancel && { color: neutral.primary }),
        },

        '@media (pointer: coarse)': {
            '&::after': {
                content: '""',
                position: 'absolute',
                inset: '-8px',
            },
        },
    };
});
