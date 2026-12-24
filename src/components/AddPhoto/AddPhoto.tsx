import { type SxProps, type Theme, Typography } from '@mui/material';
import { type DragEvent, useId } from 'react';
import { useDropzone } from 'react-dropzone';

import { PhotoPlusIcon, WarningTriangleIcon } from '../../icons';
import { Tooltip } from '../Tooltip';

import * as S from './style';

const PHOTOS = { 'image/png': ['.png'], 'image/jpeg': ['.jpg', '.jpeg'] };

const keepPage = (event: DragEvent) => event.preventDefault();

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
export const AddPhoto = ({
    title,
    onFiles,
    onRefuse,
    hint,
    action,
    error,
    isCompact = false,
    isMultiple = false,
    disabled = false,
    sx,
}: AddPhotoProps) => {
    const errorId = useId();
    const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
        accept: PHOTOS,
        multiple: isMultiple,
        disabled,
        // The zone is a real button: Enter and Space already press it
        noKeyboard: true,
        onDropAccepted: onFiles,
        onDropRejected: (refused) => onRefuse?.(refused.map(({ file }) => file)),
    });

    const Icon = isCompact && error ? WarningTriangleIcon : PhotoPlusIcon;

    const zone = (
        <S.Zone
            {...getRootProps({ role: undefined })}
            {...(disabled && { onDragOver: keepPage, onDrop: keepPage })}
            disableRipple
            disabled={disabled}
            aria-label={isCompact ? title : undefined}
            aria-describedby={error ? errorId : undefined}
            isCompact={isCompact}
            isOver={isDragActive && !isDragReject}
            hasError={Boolean(error)}
            sx={sx}
        >
            <Icon aria-hidden />
            {isCompact ? null : (
                <>
                    <Typography component="span" variant="body1" sx={{ color: 'neutral.primary' }}>
                        {title}
                    </Typography>
                    {hint ? (
                        <Typography component="span" variant="caption">
                            {hint}
                        </Typography>
                    ) : null}
                    {action ? (
                        <Typography component="span" variant="caption">
                            {action}
                        </Typography>
                    ) : null}
                    {error ? (
                        <Typography aria-hidden component="span" variant="caption" sx={{ color: 'alerts.alertText' }}>
                            {error}
                        </Typography>
                    ) : null}
                </>
            )}
        </S.Zone>
    );

    return (
        <>
            <input {...getInputProps({ style: { display: 'none' } })} />
            {error ? (
                <S.SpokenError id={errorId} role="alert">
                    {error}
                </S.SpokenError>
            ) : null}
            {isCompact ? <Tooltip title={error ?? title}>{zone}</Tooltip> : zone}
        </>
    );
};
