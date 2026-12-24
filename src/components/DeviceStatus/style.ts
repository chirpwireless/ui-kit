import { styled } from '@mui/material';

import { chirpPalette } from '../../theme/palette';

export const SIZE = 20;

export const Row = styled('span')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    minWidth: 0,
    color: chirpPalette(theme).neutral.grey5,
}));

export const Glyph = styled('svg')({
    display: 'block',
    flexShrink: 0,
    width: `${SIZE}px`,
    height: `${SIZE}px`,
    fill: 'none',
});

export const Charge = styled('span')({
    display: 'grid',
    placeItems: 'center',
    flexShrink: 0,
    width: `${SIZE}px`,
    height: `${SIZE}px`,

    '& > *': {
        gridArea: '1 / 1',
    },
});

export const Digits = styled('span', { shouldForwardProp: (prop) => prop !== 'isFull' })<{ isFull: boolean }>(
    ({ theme, isFull }) => ({
        fontFamily: theme.typography.overline.fontFamily,
        fontSize: isFull ? '9px' : '10px',
        lineHeight: 1,
        letterSpacing: isFull ? '-0.4px' : 0,
    }),
);
