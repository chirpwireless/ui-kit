import { CSSObject, Theme } from '@mui/material';
/** The room over a field: its label and the gap under it. A field without a label keeps the older 16 px. */
export declare const labelRoom: (hasLabel: boolean) => string;
/** The label over a field. Forms write the error message in it, so it turns red with the frame. */
export declare const fieldLabel: (theme: Theme) => CSSObject;
export declare const disabledField: (theme: Theme) => CSSObject;
