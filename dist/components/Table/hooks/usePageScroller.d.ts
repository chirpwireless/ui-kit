import { RefObject } from 'react';
export type PageScroller = {
    /** Null is the window; absent until the content was tall enough to tell. */
    scroller?: HTMLElement | null;
    offsetTop: number;
};
/** What moves when the page around `ref` scrolls: the window, or the part of the page that holds it. */
export declare const usePageScroller: (ref: RefObject<HTMLElement | null>, hasContent: boolean) => PageScroller;
