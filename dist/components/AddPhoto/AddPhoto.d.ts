import { SxProps, Theme } from '@mui/material';
export interface AddPhotoProps {
    /** What is added: `Add device photo`. In the compact form it is the tooltip and the accessible name */
    title: string;
    /** PNG and JPG files; one file unless `isMultiple` */
    onFiles: (files: File[]) => void;
    /** Files the zone does not take: another format, or the ones after the first where one is expected */
    onRefuse?: (files: File[]) => void;
    /** The format and the size */
    hint?: string;
    /** How to add: `Drag and drop or browse` */
    action?: string;
    /** What went wrong and what to do. The compact form shows it in the tooltip only: say it on the screen too */
    error?: string;
    /** A 48 px icon for a table row */
    isCompact?: boolean;
    isMultiple?: boolean;
    disabled?: boolean;
    sx?: SxProps<Theme>;
}
/** The place a photo is added to. For the photo itself use `PhotoTile`, for other files `Dropzone`. */
export declare const AddPhoto: ({ title, onFiles, onRefuse, hint, action, error, isCompact, isMultiple, disabled, sx, }: AddPhotoProps) => import('react').JSX.Element;
