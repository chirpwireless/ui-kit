import type { Theme } from '@mui/material';

import { CurrentTheme } from '../../styles/constants';
import { chirpPalette } from '../../theme/palette';

// The strokes of the design system's chevrons: react-date-range draws its arrows in CSS and takes no icon
const CHEVRONS = { left: 'M12 6 8 10 12 14', right: 'M8 6 12 10 8 14', down: 'M6 8 10 12 14 8' };

const CHEVRON_ATTRIBUTES =
    "xmlns='http://www.w3.org/2000/svg' width='20' height='20' fill='none' stroke='black' stroke-linecap='round' stroke-linejoin='round'";

export const chevronMask = (direction: keyof typeof CHEVRONS) =>
    `url("data:image/svg+xml,${encodeURIComponent(`<svg ${CHEVRON_ATTRIBUTES}><path d='${CHEVRONS[direction]}'/></svg>`)}") center / 20px no-repeat`;

/** The plate of a day, an arrow and a date field on the grey panel of a calendar. */
export const calendarCell = (theme: Theme) => {
    const { neutral } = chirpPalette(theme);

    return theme.palette.mode === CurrentTheme.Dark ? neutral.grey2 : neutral.white;
};

export const calendarPanel = (theme: Theme) => {
    const { neutral, borders, elevation } = chirpPalette(theme);

    return {
        backgroundColor: neutral.grey1,
        backgroundImage: 'none',
        border: `1px solid ${borders.primary}`,
        borderRadius: '12px',
        boxShadow: elevation.selector,
    };
};

export const focusRing = (theme: Theme) => ({
    outline: `2px solid ${chirpPalette(theme).primaryColors.accentHover}`,
    outlineOffset: '1px',
});
