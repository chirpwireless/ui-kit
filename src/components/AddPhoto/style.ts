import { alpha, ButtonBase, buttonBaseClasses, styled } from '@mui/material';

import { CurrentTheme } from '../../styles/constants';
import { chirpPalette } from '../../theme/palette';

export interface ZoneProps {
    isCompact: boolean;
    isOver: boolean;
    hasError: boolean;
}

const STYLE_ONLY_PROPS = ['isCompact', 'isOver', 'hasError'];

export const Zone = styled(ButtonBase, {
    shouldForwardProp: (prop) => !STYLE_ONLY_PROPS.includes(String(prop)),
})<ZoneProps>(({ theme, isCompact, isOver, hasError }) => {
    const { primaryColors, neutral, alerts } = chirpPalette(theme);

    return {
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: '8px',
        width: isCompact ? '48px' : '100%',
        height: isCompact ? '48px' : undefined,
        padding: isCompact ? 0 : '40px',
        border: `1px dashed ${hasError ? alerts.alertText : neutral.grey3}`,
        borderRadius: '8px',
        backgroundColor: theme.palette.mode === CurrentTheme.Dark ? neutral.grey2 : neutral.white,
        color: isCompact && hasError ? alerts.alertText : neutral.grey5,
        textAlign: 'center',
        transition: 'border-color 0.125s, background-color 0.125s, color 0.125s',

        '& > svg': {
            flexShrink: 0,
            width: isCompact ? '24px' : '32px',
            height: isCompact ? '24px' : '32px',
            marginBottom: isCompact ? 0 : '4px',
        },

        '&:hover': {
            borderColor: primaryColors.accent,
            ...(!(isCompact && hasError) && { color: neutral.primary }),
        },

        [`&.${buttonBaseClasses.focusVisible}`]: {
            outline: `2px solid ${primaryColors.accentHover}`,
            outlineOffset: '2px',
        },

        [`&.${buttonBaseClasses.disabled}`]: {
            opacity: 0.3,
        },

        ...(isOver && {
            borderStyle: 'solid',
            borderColor: primaryColors.accent,
            backgroundColor: alpha(primaryColors.accent, 0.1),
            color: neutral.primary,
        }),
    };
});
