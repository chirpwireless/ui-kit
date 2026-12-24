import { styled, IconButton, Stack, Typography, type Theme } from '@mui/material';

import { chirpPalette } from '../../theme/palette';
import { Button } from '../Button';

import type { ToastStatus } from './Toast';

// The same in both modes: white reads at 1.9:1 on amber and 2.4:1 on green
const tone = (theme: Theme, status: ToastStatus) => {
    const { alerts, neutral } = chirpPalette(theme);

    return status === 'error'
        ? { backgroundColor: alerts.alertFill, color: neutral.white }
        : { backgroundColor: alerts[status], color: neutral.black };
};

export const Root = styled(Stack, { shouldForwardProp: (prop) => prop !== 'status' })<{ status: ToastStatus }>(
    ({ theme, status }) => ({
        ...tone(theme, status),
        flexDirection: 'row',
        gap: '8px',
        padding: '16px',
        width: '100%',
        boxSizing: 'border-box',
    }),
);

export const IconWrap = styled('span')({
    display: 'flex',
    flexShrink: 0,
});

export const Content = styled(Stack)({
    flex: 1,
    minWidth: 0,
    gap: '4px',
    alignItems: 'flex-start',
});

export const Title = styled(Typography)({
    color: 'inherit',

    '&::first-letter': {
        textTransform: 'uppercase',
    },
});

export const Text = styled(Typography)({
    color: 'inherit',
    maxWidth: '100%',
    overflowWrap: 'anywhere',
}) as typeof Typography;

export const ActionButton = styled(Button)(({ theme }) => {
    const { neutral } = chirpPalette(theme);
    const colors = { color: neutral.black, borderColor: 'transparent' };

    return {
        '&&': {
            ...colors,
            marginTop: '4px',
            background: neutral.white,
        },
        '&&:hover, &&:active': {
            ...colors,
            background: `color-mix(in srgb, ${neutral.white} 90%, ${neutral.black})`,
        },
        '&&:focus-visible': {
            outlineColor: 'currentColor',
        },
    };
});

export const CloseButton = styled(IconButton)({
    width: '24px',
    height: '24px',
    padding: 0,
    flexShrink: 0,
    borderRadius: '4px',
    color: 'inherit',

    '&:hover': {
        backgroundColor: 'transparent',
    },
    '&:focus-visible': {
        outline: '2px solid currentColor',
    },
});
