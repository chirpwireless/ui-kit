import { SxProps, Theme } from '@mui/material';
import { ReactNode } from 'react';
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
/** Names or tags a thing. For the state of a thing use `StatusPill`. */
export declare const Badge: import('react').ForwardRefExoticComponent<BadgeProps & import('react').RefAttributes<unknown>>;
interface SimpleBadgeProps {
    text: string | ReactNode;
}
export declare const SimpleBadge: ({ text }: SimpleBadgeProps) => import('react').JSX.Element;
