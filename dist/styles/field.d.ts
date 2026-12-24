import { CSSObject, Theme } from '@mui/material';
/** The room over a field: a 16 px label and 4 px under it. Fields without a label keep it to stand level with the others. */
export declare const FIELD_LABEL_ROOM = "20px";
/** The label over a field. Forms write the error message in it, so it turns red with the frame. */
export declare const fieldLabel: (theme: Theme) => CSSObject;
export declare const disabledField: (theme: Theme) => CSSObject;
