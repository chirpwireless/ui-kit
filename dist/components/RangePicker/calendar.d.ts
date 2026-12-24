import { Theme } from '@mui/material';
declare const CHEVRONS: {
    left: string;
    right: string;
    down: string;
};
export declare const chevronMask: (direction: keyof typeof CHEVRONS) => string;
/** The plate of a day, an arrow and a date field on the grey panel of a calendar. */
export declare const calendarCell: (theme: Theme) => string;
export declare const calendarPanel: (theme: Theme) => {
    backgroundColor: string;
    backgroundImage: string;
    border: string;
    borderRadius: string;
    boxShadow: string;
};
export declare const focusRing: (theme: Theme) => {
    outline: string;
    outlineOffset: string;
};
export {};
