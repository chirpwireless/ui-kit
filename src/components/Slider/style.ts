import { Slider as MuiSlider, sliderClasses, styled } from '@mui/material';

import { CurrentTheme } from '../../styles/constants';
import { chirpPalette } from '../../theme/palette';

const COARSE_POINTER = '@media (pointer: coarse)';

export const Slider = styled(MuiSlider)(({ theme }) => {
    const { primaryColors, neutral } = chirpPalette(theme);
    const surface = theme.palette.mode === CurrentTheme.Dark ? neutral.grey1 : neutral.white;

    return {
        height: '4px',
        paddingBlock: '12px',
        color: primaryColors.accent,

        [COARSE_POINTER]: {
            paddingBlock: '20px',
        },

        [`& .${sliderClasses.rail}`]: {
            opacity: 1,
            backgroundColor: primaryColors.accentLightHover,
        },

        [`& .${sliderClasses.track}`]: {
            border: 'none',
        },

        [`& .${sliderClasses.thumb}`]: {
            width: '16px',
            height: '16px',

            '&::before': {
                boxShadow: 'none',
            },

            [`&.${sliderClasses.active}`]: {
                boxShadow: `0 0 0 4px ${primaryColors.accentLightHover}`,
            },

            // After a touch the dot stays hovered until the next tap elsewhere
            '@media (hover: hover)': {
                '&:hover': {
                    boxShadow: `0 0 0 4px ${primaryColors.accentLightHover}`,
                },
            },

            [`&.${sliderClasses.focusVisible}`]: {
                boxShadow: 'none',
                outline: `2px solid ${primaryColors.accentHover}`,
                outlineOffset: '2px',
            },
        },

        [`& .${sliderClasses.valueLabel}`]: {
            ...theme.typography.caption,
            top: '24px',
            padding: '8px 12px',
            borderRadius: '8px',
            // The pale fill lies on an opaque one: near an end the value covers the caption instead of mixing with it
            background: `linear-gradient(${primaryColors.accentLight}, ${primaryColors.accentLight}), ${surface}`,
            color: neutral.primary,
            transform: 'scale(0)',
            transformOrigin: 'top center',

            '&::before': {
                display: 'none',
            },

            [`&.${sliderClasses.valueLabelOpen}`]: {
                transform: 'scale(1)',
            },
        },

        [`& .${sliderClasses.mark}`]: {
            display: 'none',
        },

        [`& .${sliderClasses.markLabel}`]: {
            ...theme.typography.overline,
            top: '22px',
            color: neutral.grey5,

            [COARSE_POINTER]: {
                top: '30px',
            },

            '&[data-index="0"]': {
                transform: 'none',
            },

            '&[data-index="1"]': {
                transform: 'translateX(-100%)',
            },
        },

        [`&.${sliderClasses.disabled}`]: {
            opacity: 0.5,
            color: neutral.grey4,

            [`& .${sliderClasses.rail}`]: {
                backgroundColor: neutral.grey2,
            },
        },
    };
});
