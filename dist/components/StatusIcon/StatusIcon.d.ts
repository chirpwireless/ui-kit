import { SxProps, Theme } from '@mui/material';
import { ReactNode } from 'react';
import * as S from './style';
export type { StatusIconType } from './style';
export interface StatusIconProps {
    /** `refused` — access ended or a request was declined: not an error */
    type: S.StatusIconType;
    /** Replaces the glyph of the type inside the circle */
    children?: ReactNode;
    sx?: SxProps<Theme>;
}
/** The 72 px status over the title of a window; the title says the same in words, so it is hidden from screen readers. */
export declare const StatusIcon: ({ type, children, sx }: StatusIconProps) => import('react').JSX.Element;
