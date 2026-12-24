import { SxProps, Theme } from '@mui/material';
import { ReactNode } from 'react';
import * as S from './style';
export type { StatusPillTone } from './style';
export interface StatusPillProps {
    tone: S.StatusPillTone;
    /** The status word: the colour is never the only sign */
    children: ReactNode;
    sx?: SxProps<Theme>;
}
/** Tells the state of a thing. To name or tag a thing use `Badge`. */
export declare const StatusPill: ({ tone, children, sx }: StatusPillProps) => import('react').JSX.Element;
