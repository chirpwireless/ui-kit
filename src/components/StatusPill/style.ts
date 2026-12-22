import { Box, styled } from '@mui/material';

import { chirpPalette } from '../../theme/palette';

export type StatusPillTone = 'success' | 'warning' | 'alert' | 'neutral';

export const Pill = styled(Box, { shouldForwardProp: (prop) => prop !== 'tone' })<{ tone: StatusPillTone }>(({
    theme,
    tone,
}) => {
    const { neutral, alerts } = chirpPalette(theme);

    const look = {
        success: { fill: alerts.successLight, dot: alerts.success },
        warning: { fill: alerts.warningLight, dot: alerts.warning },
        alert: { fill: alerts.alertLight, dot: alerts.alert },
        neutral: { fill: neutral.grey2, dot: neutral.grey4 },
    }[tone];

    return {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        boxSizing: 'border-box',
        width: 'fit-content',
        maxWidth: '100%',
        padding: '2px 8px',
        borderRadius: '20px',
        overflow: 'hidden',
        backgroundColor: look.fill,
        color: neutral.primary,

        '&::before': {
            content: '""',
            flexShrink: 0,
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: look.dot,
        },
    };
});
