import { alpha, Box, styled } from '@mui/material';

import { chirpPalette } from '../../theme/palette';

export type StatusIconType = 'accent' | 'success' | 'warning' | 'delete' | 'refused';

const HALO_OPACITY = 0.2;

export const Halo = styled(Box, { shouldForwardProp: (prop) => prop !== 'type' })<{ type: StatusIconType }>(({
    theme,
    type,
}) => {
    const { primaryColors, alerts, neutral } = chirpPalette(theme);

    const color = {
        accent: primaryColors.accent,
        success: alerts.success,
        warning: alerts.warning,
        delete: alerts.alert,
        refused: neutral.grey4,
    }[type];

    return {
        display: 'flex',
        flexShrink: 0,
        alignItems: 'center',
        justifyContent: 'center',
        width: '72px',
        height: '72px',
        borderRadius: '50%',
        color,
        backgroundImage: `linear-gradient(180deg, ${alpha(color, HALO_OPACITY)} 0%, ${alpha(color, 0)} 100%)`,
    };
});
