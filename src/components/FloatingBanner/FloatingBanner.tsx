import { type SxProps, type Theme, Typography } from '@mui/material';
import type { ReactNode } from 'react';

import * as S from './style';

export interface FloatingBannerProps {
    title: string;
    /** A short state next to the title, such as the access level */
    detail?: string;
    /** The action row under the title */
    children?: ReactNode;
    /** Styles of the card */
    sx?: SxProps<Theme>;
}

/**
 * A card at the bottom centre of the page. Put it last inside the scrolling container: it stays in sight while the
 * page scrolls and keeps its own place under the content. On a page shorter than the screen it stands at the bottom
 * when the container is a flex column.
 */
export const FloatingBanner = ({ title, detail, children, sx }: FloatingBannerProps) => (
    <S.Place>
        <S.Card role="region" aria-label={title} sx={sx}>
            <S.Heading>
                <Typography component="span" variant="caption" sx={{ color: 'neutral.grey5' }}>
                    {title}
                </Typography>
                {detail ? (
                    <Typography component="span" variant="caption" sx={{ color: 'neutral.primary' }}>
                        {detail}
                    </Typography>
                ) : null}
            </S.Heading>
            {children}
        </S.Card>
    </S.Place>
);
