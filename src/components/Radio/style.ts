import { Radio as MuiRadio, radioClasses, styled } from '@mui/material';

import { chirpPalette } from '../../theme/palette';

const RING = '.radio-ring';

// MUI hands `fontSize` to the icon it draws
export const Ring = styled('span', { shouldForwardProp: (prop) => prop !== 'isChecked' && prop !== 'fontSize' })<{
    isChecked?: boolean;
}>(({ theme, isChecked = false }) => {
    const { primaryColors, neutral } = chirpPalette(theme);

    return {
        position: 'relative',
        display: 'block',
        boxSizing: 'border-box',
        width: '18px',
        height: '18px',
        border: `1px solid ${isChecked ? primaryColors.accent : neutral.grey5}`,
        borderRadius: '50%',

        ...(isChecked && {
            '&::after': {
                content: '""',
                position: 'absolute',
                inset: '4px',
                borderRadius: '50%',
                backgroundColor: primaryColors.accent,
            },
        }),
    };
});

export const Radio = styled(MuiRadio)(({ theme }) => {
    const { primaryColors, neutral } = chirpPalette(theme);

    return {
        flexShrink: 0,
        padding: 0,

        [`&:hover:not(.${radioClasses.checked}) ${RING}`]: {
            borderWidth: '2px',
            borderColor: primaryColors.accent,
        },

        [`&.Mui-focusVisible ${RING}`]: {
            outline: `2px solid ${primaryColors.accentHover}`,
            outlineOffset: '2px',
        },

        [`&.${radioClasses.disabled} ${RING}`]: {
            borderColor: neutral.grey3,

            '&::after': {
                backgroundColor: neutral.grey3,
            },
        },
    };
});
