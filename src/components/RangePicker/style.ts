import { styled, Menu, List, ListItem, ListItemButton } from '@mui/material';

import { chirpPalette } from '../../theme/palette';

import { calendarPanel } from './calendar';

export const RangePickerMenu = styled(Menu)(({ theme }) => ({
    '& .MuiPaper-root': {
        ...calendarPanel(theme),
        marginTop: '8px',
        width: '576px',
        height: 'auto',
        padding: '16px',

        '.MuiMenu-list': {
            display: 'block',
            padding: 0,
        },
    },

    [theme.breakpoints.down('lg')]: {
        '& .MuiPaper-root': {
            width: '100%',
            maxWidth: '100%',
            padding: '16px 20px',
            left: '0 !important',
            right: '0 !important',
            zIndex: '901',
        },
    },
}));

export const CalendarQuickSelect = styled(List)({
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    width: '100%',
    padding: 0,
});

export const CalendarQuickSelectItem = styled(ListItem)({
    padding: 0,
    margin: 0,
});

/** A ready period: a row of a menu. Mark the chosen one with `selected`. */
export const CalendarQuickSelectButton = styled(ListItemButton)(({ theme }) => {
    const { neutral, primaryColors } = chirpPalette(theme);
    const active = { backgroundColor: primaryColors.accentLight, color: neutral.primary };

    return {
        ...theme.typography.body1,
        // `::first-letter` works only in a block
        display: 'block',
        textAlign: 'start',
        minHeight: '36px',
        padding: '8px',
        borderRadius: '8px',
        color: neutral.grey5,

        '&::first-letter': {
            textTransform: 'uppercase',
        },
        '&:hover, &.Mui-focusVisible': active,
        '&.Mui-selected, &.Mui-selected:hover, &.Mui-selected.Mui-focusVisible': active,

        svg: {
            float: 'inline-end',
        },
    };
});
