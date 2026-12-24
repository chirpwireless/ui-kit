import { CircularProgress, type SxProps, type Theme } from '@mui/material';

import { CloseIcon, TrashIcon } from '../../icons';
import { Spoken } from '../../styles/spoken';
import { MediaImage } from '../MediaImage';

import * as S from './style';

interface PhotoTileBaseProps {
    src: string;
    alt: string;
    /** The time of the upload in words: `Uploading photo`. While it is set, the button cancels the upload */
    uploadingLabel?: string;
    /** The size of the tile: it has none of its own */
    sx?: SxProps<Theme>;
}

/** Without `onRemove` the photo is only shown. */
export type PhotoTileProps = PhotoTileBaseProps &
    ({ onRemove: () => void; removeLabel: string } | { onRemove?: undefined; removeLabel?: string });

/** A photo in the place of `AddPhoto`. */
export const PhotoTile = ({ src, alt, uploadingLabel, onRemove, removeLabel, sx }: PhotoTileProps) => {
    const isUploading = Boolean(uploadingLabel);

    return (
        <S.Tile sx={sx}>
            <S.Picture>
                <MediaImage src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </S.Picture>
            {isUploading ? (
                <S.Veil role="status">
                    <Spoken>{uploadingLabel}</Spoken>
                    <CircularProgress size={24} color="inherit" aria-hidden />
                </S.Veil>
            ) : null}
            {onRemove ? (
                <S.Corner>
                    <S.RemoveButton size="small" label={removeLabel} isCancel={isUploading} onClick={onRemove}>
                        {isUploading ? <CloseIcon aria-hidden /> : <TrashIcon aria-hidden />}
                    </S.RemoveButton>
                </S.Corner>
            ) : null}
        </S.Tile>
    );
};
