import type { CSSObject, Theme } from '@mui/material';

import { chirpPalette } from '../theme/palette';

/** The room over a field: a 16 px label and 4 px under it. Fields without a label keep it to stand level with the others. */
export const FIELD_LABEL_ROOM = '20px';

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
