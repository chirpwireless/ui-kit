import { ButtonBase, styled } from '@mui/material';

import { capitalsLift } from '../../styles/capitals';
import { CurrentTheme } from '../../styles/constants';
import { chirpPalette } from '../../theme/palette';
import { ButtonProps } from './Button';

/** The text of a button: its capitals stand in the middle of the button. */
export const Label = styled('span')(({ theme }) => ({
    position: 'relative',
    top: `${capitalsLift(theme)}px`,
}));

// Styling-only props: ButtonBase spreads whatever it receives onto the DOM node, so keep them out
const STYLE_ONLY_PROPS = ['fullWidth', 'size', 'variant', 'hasIcon'];

export const Button = styled(ButtonBase, { shouldForwardProp: (prop) => !STYLE_ONLY_PROPS.includes(String(prop)) })<
    Pick<ButtonProps, 'fullWidth' | 'size' | 'variant' | 'hasIcon'>
>(({ fullWidth, theme, size, variant, hasIcon }) => ({
    boxSizing: 'border-box',
    borderRadius: '8px',
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    cursor: 'pointer',
    fontFamily: theme.typography.button.fontFamily,
    fontStyle: 'normal',
    fontWeight: 500,
    fontSize: '13px',
    lineHeight: '20px',
    letterSpacing: '0.4px',
    transition: 'all 0.125s',
    gap: '4px',
    whiteSpace: 'nowrap',
    width: fullWidth ? '100%' : '',

    '&:disabled': {
        opacity: 0.3,
    },

    '&:focus-visible': {
        outline: `2px solid ${chirpPalette(theme).primaryColors.accentHover}`,
        // A sidebar clips whatever stands out of its buttons
        outlineOffset: variant === 'sidebar' ? '-2px' : '2px',
    },

    ...(size === 'big' && {
        padding: hasIcon ? '14px 24px 14px 20px' : '14px 24px',
        minHeight: '48px',
        height: '48px',
    }),

    ...(size === 'medium' && {
        padding: hasIcon ? '8px 20px 8px 16px' : '8px 16px',
        minHeight: '36px',
        height: '36px',
    }),

    ...(size === 'small' && {
        padding: hasIcon ? '4px 16px 4px 12px' : '4px 12px',
        minHeight: '28px',
        height: '28px',
    }),

    ...(variant === 'primary' && {
        background: chirpPalette(theme).primaryColors.accent,
        color: theme.palette.secondary.main,
        border: `1px solid ${chirpPalette(theme).primaryColors.accent}`,

        '&:hover, &:active': {
            background: chirpPalette(theme).primaryColors.accentHover,
            borderColor: chirpPalette(theme).primaryColors.accentHover,
        },
    }),

    ...(variant === 'secondary' && {
        background: chirpPalette(theme).primaryColors.accentLight,
        color: chirpPalette(theme).primaryColors.accent,

        '&:hover, &:active': {
            background: chirpPalette(theme).additionalColors.buttonSecondaryHv,
            color: chirpPalette(theme).primaryColors.accentHover,
        },
    }),

    ...(variant === 'sidebar' && {
        background: 'transparent',
        color: chirpPalette(theme).neutral.primary,
        border: `1px solid transparent`,

        '&:hover, &:active': {
            background: chirpPalette(theme).primaryColors.accentLight2,
        },
    }),

    ...(variant === 'tertiary' && {
        background:
            theme.palette.mode === CurrentTheme.Dark
                ? chirpPalette(theme).neutral.grey1
                : chirpPalette(theme).neutral.white,
        color: chirpPalette(theme).neutral.primary,
        border: `1px solid ${chirpPalette(theme).borders.primary}`,

        '&:hover, &:active': {
            background: chirpPalette(theme).primaryColors.accentLightHover,
            color: chirpPalette(theme).primaryColors.accentHover,
            borderColor: 'transparent',
        },
    }),

    ...(variant === 'icon' && {
        background:
            theme.palette.mode === CurrentTheme.Dark
                ? chirpPalette(theme).neutral.black
                : chirpPalette(theme).neutral.white,
        color: chirpPalette(theme).neutral.primary,
        border: 'none',

        ...(size === 'small' && {
            padding: '5px',
            minWidth: fullWidth ? '100%' : '28px',
            width: fullWidth ? '100%' : '28px',
            height: '28px',
        }),

        ...(size === 'medium' && {
            padding: '9px',
            minWidth: fullWidth ? '100%' : '36px',
            width: fullWidth ? '100%' : '36px',
            height: '36px',
        }),

        ...(size === 'big' && {
            padding: '15px',
            minWidth: fullWidth ? '100%' : '48px',
            width: fullWidth ? '100%' : '48px',
            height: '48px',
        }),

        '&:hover, &:active': {
            background: chirpPalette(theme).primaryColors.accentLightHover,
            color: chirpPalette(theme).primaryColors.accentHover,
        },
    }),

    ...(variant === 'danger' && {
        background: chirpPalette(theme).alerts.alertLight,
        color: chirpPalette(theme).alerts.alertText,

        '&:hover, &:active': {
            background: chirpPalette(theme).alerts.alertLightHover,
        },
    }),

    ...(variant === 'dangerFilled' && {
        background: chirpPalette(theme).alerts.alertFill,
        color: theme.palette.secondary.main,

        '&:hover, &:active': {
            background: chirpPalette(theme).alerts.alertFillHover,
        },
    }),

    ...(variant === 'text' && {
        padding: 0,
        minHeight: '20px',
        height: '20px',
        borderRadius: 0,
        color: chirpPalette(theme).primaryColors.accent,

        '&:hover, &:active': {
            color: chirpPalette(theme).primaryColors.accentHover,
            textDecoration: 'underline',
        },
    }),

    ...(variant === 'outlined' && {
        background: 'transparent',
        color: chirpPalette(theme).primaryColors.accent,
        border: `1px solid ${chirpPalette(theme).primaryColors.accent}`,

        '&:hover, &:active': {
            background: chirpPalette(theme).primaryColors.accentLight2,
            color: chirpPalette(theme).primaryColors.accentHover,
            borderColor: chirpPalette(theme).primaryColors.accentHover,
        },
    }),

    ...(variant === 'grouped' && {
        background: chirpPalette(theme).primaryColors.accent,
        color: theme.palette.secondary.main,
        border: `1px solid ${chirpPalette(theme).primaryColors.accent}`,

        '&:hover, &:active': {
            background: chirpPalette(theme).primaryColors.accentHover,
        },
    }),
}));
