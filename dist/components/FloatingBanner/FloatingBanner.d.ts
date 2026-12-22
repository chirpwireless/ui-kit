import { SxProps, Theme } from '@mui/material';
import { ReactNode } from 'react';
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
export declare const FloatingBanner: ({ title, detail, children, sx }: FloatingBannerProps) => import('react').JSX.Element;
