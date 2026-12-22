import { alpha, Box, styled } from '@mui/material';

import { chirpPalette } from '../../theme/palette';

export type InlineAlertTone = 'warning' | 'alert' | 'neutral';

const NEUTRAL_FILL_OPACITY = 0.1;

export const Alert = styled(Box, { shouldForwardProp: (prop) => prop !== 'tone' })<{ tone: InlineAlertTone }>(({
    theme,
    tone,
}) => {
    const { neutral, alerts } = chirpPalette(theme);

    const fill = {
        warning: alerts.warningLight,
        alert: alerts.alertLight,
        neutral: alpha(neutral.grey5, NEUTRAL_FILL_OPACITY),
    }[tone];

    return {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '12px 16px',
        boxSizing: 'border-box',
        width: '100%',
        padding: '20px',
        borderRadius: '12px',
        backgroundColor: fill,
        color: neutral.primary,

        [theme.breakpoints.down('sm')]: {
            flexDirection: 'column',
            flexWrap: 'nowrap',
            alignItems: 'flex-start',
            gap: '12px',
            padding: '16px',
        },
    };
});

export const Icon = styled(Box, { shouldForwardProp: (prop) => prop !== 'tone' })<{ tone: InlineAlertTone }>(({
    theme,
    tone,
}) => {
    const { neutral, alerts } = chirpPalette(theme);

    return {
        display: 'flex',
        flexShrink: 0,
        color: tone === 'neutral' ? neutral.grey5 : alerts[tone],

        '& svg': {
            width: '24px',
            height: '24px',
        },
    };
});

export const Content = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    flex: '1 1 200px',
    gap: '4px',
    minWidth: 0,
    overflowWrap: 'anywhere',

    [theme.breakpoints.down('sm')]: {
        flex: 'none',
        width: '100%',
    },
}));

export const Actions = styled(Box)(() => ({
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    flexShrink: 0,
    gap: '8px',
    maxWidth: '100%',
}));
