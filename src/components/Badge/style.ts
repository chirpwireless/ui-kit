import { Box, styled } from '@mui/material';

import { chirpPalette } from '../../theme/palette';

export type BadgeState = 'default' | 'accent' | 'disabled';

const ICON_SIZE = '16px';

export const Badge = styled(Box, { shouldForwardProp: (prop) => prop !== 'state' })<{ state: BadgeState }>(({
    theme,
    state,
}) => {
    const { neutral, primaryColors, borders } = chirpPalette(theme);

    const look = {
        default: { backgroundColor: neutral.grey2, color: neutral.primary, iconColor: 'inherit' },
        accent: {
            backgroundColor: primaryColors.accentLight,
            color: neutral.primary,
            iconColor: primaryColors.accent,
        },
        // No fill: on a dark card grey1 is the card's own colour, the border keeps the shape
        disabled: { backgroundColor: 'transparent', color: neutral.grey3, iconColor: 'inherit' },
    }[state];

    return {
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        boxSizing: 'border-box',
        width: 'fit-content',
        maxWidth: '100%',
        height: '24px',
        padding: '0 12px',
        borderRadius: '12px',
        overflow: 'hidden',
        backgroundColor: look.backgroundColor,
        color: look.color,
        boxShadow: state === 'disabled' ? `inset 0 0 0 1px ${borders.primary}` : 'none',

        '& svg': {
            flexShrink: 0,
            width: ICON_SIZE,
            height: ICON_SIZE,
            color: look.iconColor,
        },
    };
});

export const SimpleBadge = styled(Badge)(() => ({
    float: 'left',
    margin: '2px',
}));
