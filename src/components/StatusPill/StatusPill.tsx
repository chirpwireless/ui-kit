import { type SxProps, type Theme, Typography } from '@mui/material';
import type { ReactNode } from 'react';

import * as S from './style';

export type { StatusPillTone } from './style';

export interface StatusPillProps {
    tone: S.StatusPillTone;
    /** The status word: the colour is never the only sign */
    children: ReactNode;
    sx?: SxProps<Theme>;
}

/** Tells the state of a thing. To name or tag a thing use `Badge`. */
export const StatusPill = ({ tone, children, sx }: StatusPillProps) => (
    <S.Pill tone={tone} sx={sx}>
        <Typography component="span" variant="caption" noWrap sx={{ color: 'inherit', minWidth: 0 }}>
            {children}
        </Typography>
    </S.Pill>
);
