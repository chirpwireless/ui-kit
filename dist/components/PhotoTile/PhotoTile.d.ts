import { SxProps, Theme } from '@mui/material';
interface PhotoTileBaseProps {
    src: string;
    alt: string;
    /** The time of the upload in words: `Uploading photo`. While it is set, the button cancels the upload */
    uploadingLabel?: string;
    /** The size of the tile: it has none of its own */
    sx?: SxProps<Theme>;
}
/** Without `onRemove` the photo is only shown. */
export type PhotoTileProps = PhotoTileBaseProps & ({
    onRemove: () => void;
    removeLabel: string;
} | {
    onRemove?: undefined;
    removeLabel?: undefined;
});
/** A photo in the place of `AddPhoto`. */
export declare const PhotoTile: ({ src, alt, uploadingLabel, onRemove, removeLabel, sx }: PhotoTileProps) => import('react').JSX.Element;
export {};
