import { alpha, styled, Stack } from '@mui/material';
import 'react-date-range/dist/styles.css';

import { CurrentTheme } from '../../styles/constants';
import { chirpPalette } from '../../theme/palette';

import { calendarCell, chevronMask, focusRing } from './calendar';

const CELL = 28;
const ARROW = 36;
const HEAD_GAP = 12;
const TITLE_LINE = 16;
const MONTH = 264;
const MONTH_GAP = 16;
const DASH = 12;

export const RangePickerWrapper = styled(Stack)(({ theme }) => {
    const { neutral, borders, primaryColors } = chirpPalette(theme);
    const { caption, body1 } = theme.typography;
    const { accent, accentLight } = primaryColors;
    const cell = calendarCell(theme);
    const ring = focusRing(theme);
    const fill = { position: 'absolute', inset: 0, borderRadius: '3px' } as const;

    return {
        '.rdrCalendarWrapper': {
            ...caption,
            color: neutral.grey5,
            background: 'transparent',
            width: 'min-content',
            minWidth: `${MONTH}px`,
        },
        '.rdrDateDisplayWrapper, .rdrDateRangeWrapper': {
            background: 'transparent',
        },
        '.rdrDateDisplay': {
            margin: 0,
            display: 'flex',
            gap: `${DASH + 16}px`,
        },
        '.rdrDateDisplayItem': {
            position: 'relative',
            flex: 1,
            minWidth: 0,
            borderRadius: '8px',
            border: `1px solid ${borders.primary}`,
            backgroundColor: cell,
            boxShadow: 'none',
        },
        '.rdrDateDisplayItemActive': {
            borderColor: accent,
        },
        '.rdrDateDisplayItem + .rdrDateDisplayItem': {
            margin: 0,

            '&::before': {
                content: '""',
                position: 'absolute',
                top: '50%',
                insetInlineStart: `${-(DASH + 9)}px`,
                width: `${DASH}px`,
                height: '1px',
                background: neutral.grey3,
            },
        },
        '.rdrDateInput': {
            width: '100%',
        },
        '.rdrDateDisplayItem input': {
            ...body1,
            height: '34px',
            padding: '0 16px',
            border: 'none',
            textAlign: 'start',
            cursor: 'pointer',
            width: '100%',
            backgroundColor: 'transparent',
            color: neutral.primary,
        },
        '.rdrMonthAndYearWrapper': {
            alignItems: 'center',
            height: `${ARROW}px`,
            padding: 0,
            marginTop: '16px',
            marginBottom: `${HEAD_GAP}px`,
        },
        // Only the calendar of one date chooses the month and the year from lists
        '.rdrMonthAndYearPickers': {
            display: 'none',
            justifyContent: 'center',
            gap: '4px',
        },
        '.rdrMonthPicker, .rdrYearPicker': {
            position: 'relative',
            margin: 0,
            color: neutral.grey5,

            '&::after': {
                content: '""',
                position: 'absolute',
                insetBlock: 0,
                insetInlineEnd: '2px',
                width: '20px',
                background: 'currentColor',
                mask: chevronMask('down'),
                pointerEvents: 'none',
            },
        },
        '.rdrMonthAndYearPickers select': {
            ...caption,
            appearance: 'none',
            color: neutral.grey5,
            padding: '8px',
            paddingInlineEnd: '24px',
            border: 0,
            borderRadius: '8px',
            background: 'transparent',
            cursor: 'pointer',
            textAlign: 'start',

            '&:focus-visible': ring,
        },
        '.rdrMonthAndYearPickers select:hover': {
            background: accentLight,
        },
        '.rdrNextPrevButton': {
            position: 'relative',
            width: `${ARROW}px`,
            height: `${ARROW}px`,
            margin: 0,
            padding: 0,
            border: 0,
            borderRadius: '8px',
            background: cell,
            color: neutral.primary,

            i: {
                display: 'none',
            },
            '&::after': {
                content: '""',
                position: 'absolute',
                inset: 0,
                background: 'currentColor',
            },
            '&:focus-visible': ring,
        },
        '.rdrNextPrevButton:hover': {
            // A step darker than `accentLight`, taken from the accent: partner themes recolour only that one
            background: alpha(accent, 0.2),
        },
        '.rdrPprevButton::after': {
            mask: chevronMask('left'),
        },
        '.rdrNextButton::after': {
            mask: chevronMask('right'),
        },
        '.rdrNextPrevButton:dir(rtl)::after': {
            transform: 'scaleX(-1)',
        },
        '.rdrWeekDays': {
            padding: 0,
            marginBottom: '8px',

            '.rdrWeekDay': {
                ...caption,
                color: neutral.grey5,
            },
        },
        '.rdrMonths.rdrMonthsHorizontal': {
            gap: `${MONTH_GAP}px`,
        },
        '.rdrMonth': {
            width: `${MONTH}px`,
            padding: 0,
            position: 'relative',

            // The name stands in the row of the arrows, over its own month
            '.rdrMonthName': {
                ...caption,
                position: 'absolute',
                top: `${-(HEAD_GAP + (ARROW + TITLE_LINE) / 2)}px`,
                left: `${ARROW}px`,
                right: `${ARROW}px`,
                padding: 0,
                color: neutral.grey5,
                textAlign: 'center',
            },
        },
        '.rdrDays': {
            gap: '2px',
        },
        '.rdrDay': {
            position: 'relative',
            boxSizing: 'inherit',
            width: 'calc((100% - 12px) / 7)',
            height: `${CELL}px`,
            font: 'inherit',
            lineHeight: `${CELL}px`,
            cursor: 'pointer',
            borderRadius: '3px',
            border: 0,
            background: cell,

            '.rdrDayNumber': {
                position: 'relative',
                zIndex: 1,
            },
            '.rdrDayNumber span': {
                color: neutral.grey5,
            },
            '& :is(.rdrStartEdge, .rdrEndEdge, .rdrSelected) ~ .rdrDayNumber span': {
                color: neutral.white,
            },
            '&.rdrDayHovered': {
                boxShadow: `inset 0 0 0 1px ${accent}`,
            },
            '&:focus-visible': ring,

            // On a dark panel the accent wash alone is as bright as an ordinary day, so the plate stays under it
            ...(theme.palette.mode === CurrentTheme.Light && {
                '&:has(.rdrInRange, .rdrDayStartPreview, .rdrDayInPreview, .rdrDayEndPreview)': {
                    background: 'transparent',
                },
            }),
            '&.rdrDayDisabled': {
                cursor: 'not-allowed',
                opacity: 0.3,
            },
            '&.rdrDayPassive': {
                visibility: 'hidden',
            },
        },
        '.rdrDayToday .rdrDayNumber span::after': {
            content: '""',
            position: 'absolute',
            left: '50%',
            bottom: '4px',
            width: '12px',
            height: '1px',
            transform: 'translateX(-50%)',
            background: accent,
        },
        '.rdrDayToday :is(.rdrStartEdge, .rdrEndEdge, .rdrSelected) ~ .rdrDayNumber span::after': {
            background: neutral.white,
        },
        '.rdrDayStartPreview, .rdrDayInPreview, .rdrDayEndPreview, .rdrInRange': {
            ...fill,
            pointerEvents: 'none',
            background: accentLight,
        },
        '.rdrStartEdge, .rdrEndEdge, .rdrSelected': {
            ...fill,
            background: accent,
        },
    };
});

export const MobileDateInput = styled('input')(({ theme }) => {
    const { neutral, borders, primaryColors } = chirpPalette(theme);

    return {
        ...theme.typography.body1,
        boxSizing: 'border-box',
        padding: '7px 16px',
        cursor: 'pointer',
        height: '36px',
        border: `1px solid ${borders.primary}`,
        borderRadius: '8px',
        backgroundColor: calendarCell(theme),
        width: '100%',
        color: neutral.primary,

        '&:focus': {
            outline: 'none',
            borderColor: primaryColors.accent,
        },
        '&::-webkit-calendar-picker-indicator': {
            filter: theme.palette.mode === CurrentTheme.Dark ? 'invert(0.7)' : 'none',
        },
    };
});
