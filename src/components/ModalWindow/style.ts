import { Box, Dialog as MuiDialog, dialogClasses, Stack, styled } from '@mui/material';

import { chirpPalette } from '../../theme/palette';

export type ButtonDirection = 'row' | 'column' | 'row-reverse' | 'column-reverse';

export const Dialog = styled(MuiDialog, { shouldForwardProp: (prop) => prop !== 'width' })<{
    width: string | number;
}>(({ theme, width }) => ({
    [`& .${dialogClasses.container}`]: {
        [theme.breakpoints.down('md')]: {
            alignItems: 'flex-end',
        },
    },

    [`& .${dialogClasses.paper}`]: {
        width: '100%',
        minWidth: 0,
        maxWidth: width,
        padding: '24px',
        borderRadius: '12px',
        backgroundColor: chirpPalette(theme).neutral.grey1,
        border: 'none',
        boxShadow: 'none',

        [theme.breakpoints.down('md')]: {
            margin: 0,
            minWidth: '100%',
            maxHeight: '100dvh',
            overflowY: 'auto',
            padding: '40px 20px',
            borderRadius: '12px 12px 0 0',
        },
    },
}));

export const Column = styled(Stack)(() => ({
    gap: '24px',
}));

export const Icon = styled(Box)(() => ({
    display: 'flex',
    justifyContent: 'center',
}));

export const Header = styled(Stack)(() => ({
    gap: '12px',
    textAlign: 'center',
    overflowWrap: 'anywhere',
}));

export const Titles = styled(Stack)(() => ({
    gap: '8px',
}));

const NARROW_DIRECTION: Record<ButtonDirection, ButtonDirection> = {
    row: 'column-reverse',
    'row-reverse': 'column',
    column: 'column',
    'column-reverse': 'column-reverse',
};

const WRAP: Record<ButtonDirection, 'wrap' | 'wrap-reverse' | 'nowrap'> = {
    row: 'wrap-reverse',
    'row-reverse': 'wrap',
    column: 'nowrap',
    'column-reverse': 'nowrap',
};

export const Actions = styled(Box, { shouldForwardProp: (prop) => prop !== 'direction' })<{
    direction: ButtonDirection;
}>(({ theme, direction }) => {
    const isRow = direction === 'row' || direction === 'row-reverse';

    return {
        display: 'flex',
        flexDirection: direction,
        // Labels that do not fit side by side stack with the main button on top
        flexWrap: WRAP[direction],
        gap: '12px',

        ...(isRow && {
            '& > button': {
                flex: '1 1 calc(50% - 6px)',
                minWidth: 'max-content',
            },
        }),

        [theme.breakpoints.down('sm')]: {
            flexDirection: NARROW_DIRECTION[direction],
            flexWrap: 'nowrap',
            alignItems: 'center',

            '& > button': {
                flex: 'none',
            },
        },
    };
});

export const Label = styled('span')(() => ({
    position: 'relative',
}));

export const LoaderSlot = styled('span')(() => ({
    position: 'absolute',
    top: '50%',
    right: '100%',
    display: 'flex',
    marginRight: '4px',
    transform: 'translateY(-50%)',
}));
