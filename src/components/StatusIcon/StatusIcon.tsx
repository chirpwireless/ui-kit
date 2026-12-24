import type { SxProps, Theme } from '@mui/material';
import type { ReactNode } from 'react';

import { CheckCircleOutlinedIcon, TrashIcon } from '../../icons';

import { DiamondGlyph, NoEntryGlyph } from './glyphs';
import * as S from './style';

export type { StatusIconType } from './style';

export interface StatusIconProps {
    /** `refused` — access ended or a request was declined: not an error */
    type: S.StatusIconType;
    /** Replaces the glyph of the type inside the circle */
    children?: ReactNode;
    sx?: SxProps<Theme>;
}

const GLYPH: Record<S.StatusIconType, ReactNode> = {
    accent: <CheckCircleOutlinedIcon />,
    success: <CheckCircleOutlinedIcon />,
    warning: <DiamondGlyph />,
    delete: <TrashIcon width={40} height={40} />,
    refused: <NoEntryGlyph />,
};

/** The 72 px status over the title of a window; the title says the same in words, so it is hidden from screen readers. */
export const StatusIcon = ({ type, children, sx }: StatusIconProps) => (
    <S.Halo type={type} aria-hidden sx={sx}>
        {children ?? GLYPH[type]}
    </S.Halo>
);
