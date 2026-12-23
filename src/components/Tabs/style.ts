import { Box, Tab as MuiTab, Tabs as MuiTabs, styled } from '@mui/material';

import { chirpPalette } from '../../theme/palette';

// 12 px to the label with the border of the tab
const TAB_SIZE = {
    height: '24px',
    maxHeight: '24px',
    padding: '0 11px',
};

export const TabBadge = styled('span')(({ theme }) => {
    const palette = chirpPalette(theme);

    return {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 16,
        height: 15,
        borderRadius: '3px',
        padding: '1px 4px',
        fontSize: '10px',
        lineHeight: '12px',
        fontWeight: 400,
        letterSpacing: '0.5px',
        backgroundColor: theme.palette.background.primary,
        color: palette.neutral.grey5,

        '.Mui-selected &': {
            backgroundColor: palette.neutral.white,
            color: palette.primaryColors.accent,
        },
    };
});

export const TabsContainer = styled(Box)(({ theme }) => ({
    backgroundColor: theme.palette.background.primary,
    borderRadius: '6px',
    gap: '4px',
    width: 'fit-content',
    border: `1px solid ${chirpPalette(theme).borders.primary}`,
    boxSizing: 'border-box',
    height: '32px',
    display: 'flex',
    alignItems: 'center',

    '& .MuiTabs-root': {
        padding: '0 3px',
        minHeight: 'auto',
    },
    '& .MuiTab-root': TAB_SIZE,

    [theme.breakpoints.down('md')]: {
        overflow: 'hidden',
        maxWidth: '100%',

        '& .MuiTab-root': {
            minWidth: '58px',
            width: 'fit-content',
        },
    },
}));

export const Tabs = styled(MuiTabs)(({ theme }) => ({
    minWidth: 'min-content',
    minHeight: 'auto',

    [theme.breakpoints.down('sm')]: {
        minWidth: 0,
    },

    '.MuiTabs-list': {
        columnGap: '4px',
    },

    '.MuiTabs-fixed': {
        [theme.breakpoints.down('sm')]: {
            // MUI sets `overflow: hidden` inline
            overflowX: 'auto !important',
            scrollbarWidth: 'none',
        },
    },

    // Room for the two 40 px arrows: they appear after MUI has scrolled to the selected tab
    '.MuiTabs-scrollableX': {
        scrollPaddingInlineEnd: '80px',
    },

    '.MuiTabScrollButton-root.Mui-disabled': {
        display: 'none',
    },

    '.MuiTabs-indicator': {
        display: 'none',
    },
}));

export const Tab = styled(MuiTab)(({ theme }) => {
    const palette = chirpPalette(theme);

    return {
        minWidth: 'auto',
        minHeight: 'auto',
        ...TAB_SIZE,
        border: '1px solid transparent',
        borderRadius: '4px',
        fontFamily: theme.typography.fontFamily,
        fontSize: '12px',
        fontWeight: 400,
        letterSpacing: '0.4px',
        color: palette.neutral.grey5,
        backgroundColor: palette.neutral.grey1,

        '&:hover:not(.Mui-selected)': {
            borderColor: palette.neutral.grey2,
        },

        // Inside the tab: the row clips whatever stands out of it
        '&.Mui-focusVisible': {
            outline: `2px solid ${palette.neutral.primary}`,
            outlineOffset: '-2px',
        },

        '&.Mui-selected': {
            color: palette.neutral.white,
            backgroundColor: palette.primaryColors.accent,
        },
    };
});
