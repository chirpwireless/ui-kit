import { type SxProps, type Theme, Typography } from '@mui/material';
import { forwardRef, type ReactNode } from 'react';

import * as S from './style';

export type { BadgeState } from './style';

export interface BadgeProps {
    index?: number;
    text: string;
    /** `accent` marks the one that matters, `disabled` — something the item does not have */
    state?: S.BadgeState;
    /** Drawn at 16 px before the text: in the accent colour on the accent badge, in the text colour otherwise */
    icon?: ReactNode;
    sx?: SxProps<Theme>;
    getRef?: (index: number) => React.RefObject<HTMLElement>;
}

const BadgeText = ({ children }: { children: ReactNode }) => (
    <Typography component="span" variant="caption" noWrap sx={{ color: 'inherit', minWidth: 0 }}>
        {children}
    </Typography>
);

/** Names or tags a thing. For the state of a thing use `StatusPill`. */
export const Badge = forwardRef(({ index, text, state = 'default', icon, sx, getRef }: BadgeProps, ref) => {
    if (!text) return null;

    return (
        <S.Badge ref={getRef ? getRef(index ?? 0) : ref} state={state} sx={sx}>
            {icon}
            <BadgeText>{text}</BadgeText>
        </S.Badge>
    );
});

interface SimpleBadgeProps {
    text: string | ReactNode;
}

export const SimpleBadge = ({ text }: SimpleBadgeProps) => (
    <S.SimpleBadge state="default">
        <BadgeText>{text}</BadgeText>
    </S.SimpleBadge>
);

Badge.displayName = 'Badge';
