import { Box, styled } from '@mui/material';

import { CurrentTheme } from '../../styles/constants';
import { chirpPalette } from '../../theme/palette';

// Sticky, not fixed: the banner keeps its own place under the content, so it never covers the end of the page.
// `marginTop: auto` drops it to the bottom of a page shorter than the screen when the page is a flex column.
export const Place = styled(Box)(({ theme }) => ({
    position: 'sticky',
    bottom: 0,
    zIndex: 1,
    display: 'flex',
    justifyContent: 'center',
    flexShrink: 0,
    boxSizing: 'border-box',
    width: '100%',
    marginTop: 'auto',
    padding: '24px 16px',
    pointerEvents: 'none',

    [theme.breakpoints.down('sm')]: {
        paddingBottom: '16px',
    },
}));

export const Card = styled(Box)(({ theme }) => {
    const { neutral, primaryColors } = chirpPalette(theme);

    return {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        boxSizing: 'border-box',
        width: '300px',
        maxWidth: '100%',
        padding: '12px 16px',
        border: `1px solid ${primaryColors.accent}`,
        borderRadius: '12px',
        backgroundColor: theme.palette.mode === CurrentTheme.Dark ? neutral.grey1 : neutral.white,
        pointerEvents: 'auto',
    };
});

export const Heading = styled(Box)(() => ({
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    columnGap: '8px',
    textAlign: 'center',
}));
