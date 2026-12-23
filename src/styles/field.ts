import type { CSSObject, Theme } from '@mui/material';

import { chirpPalette } from '../theme/palette';

const LABEL_LINE = 16;
const LABEL_GAP = 4;

/** The room over a field: its label and the gap under it. A field without a label keeps the older 16 px. */
export const labelRoom = (hasLabel: boolean) => `${hasLabel ? LABEL_LINE + LABEL_GAP : LABEL_LINE}px`;

/** The label over a field. Forms write the error message in it, so it turns red with the frame. */
export const fieldLabel = (theme: Theme): CSSObject => {
    const { neutral, alerts } = chirpPalette(theme);

    return {
        ...theme.typography.caption,
        left: 0,
        maxWidth: '100%',
        padding: 0,
        backgroundColor: 'transparent',
        color: neutral.grey5,
        transform: 'none',

        '&.Mui-focused, &.Mui-disabled': {
            color: neutral.grey5,
        },

        '&.Mui-error': {
            color: alerts.alertText,
        },
    };
};

export const disabledField = (theme: Theme): CSSObject => {
    const { neutral, borders } = chirpPalette(theme);

    return {
        backgroundColor: neutral.grey2,
        borderColor: borders.primary,

        '& .MuiInputBase-input.Mui-disabled': {
            color: neutral.grey4,
            WebkitTextFillColor: neutral.grey4,
        },

        '& .MuiSelect-icon, & .MuiAutocomplete-popupIndicator': {
            color: neutral.grey4,
        },
    };
};
