import { type RefObject, useLayoutEffect, useState } from 'react';

const SCROLLABLE = /auto|scroll/;

// A box may be allowed to scroll and still grow with its content: such a box never moves, so it is passed by.
const isScrolling = (element: HTMLElement) =>
    SCROLLABLE.test(getComputedStyle(element).overflowY) && element.scrollHeight > element.clientHeight + 1;

const findScroller = (element: HTMLElement): HTMLElement | null => {
    for (let parent = element.parentElement; parent && parent !== document.body; parent = parent.parentElement) {
        if (isScrolling(parent)) return parent;
    }

    return null;
};

const offsetInside = (element: HTMLElement, scroller: HTMLElement | null) => {
    const { top } = element.getBoundingClientRect();

    if (!scroller) return Math.round(top + window.scrollY);

    return Math.round(top - scroller.getBoundingClientRect().top - scroller.clientTop + scroller.scrollTop);
};

export type PageScroller = {
    /** Null is the window; absent until the content was tall enough to tell. */
    scroller?: HTMLElement | null;
    offsetTop: number;
};

/** What moves when the page around `ref` scrolls: the window, or the part of the page that holds it. */
export const usePageScroller = (ref: RefObject<HTMLElement | null>, hasContent: boolean): PageScroller => {
    const [state, setState] = useState<PageScroller>({ offsetTop: 0 });

    // The page around changes its height and its layout without telling, so both are read after every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- setState runs only when what was read has changed
    useLayoutEffect(() => {
        const element = ref.current;

        if (!element || !hasContent) return;

        // Once found, a scroller stays one while the list is too short to move it.
        const scroller = state.scroller?.contains(element) ? state.scroller : findScroller(element);
        const offsetTop = offsetInside(element, scroller);

        if (scroller !== state.scroller || offsetTop !== state.offsetTop) setState({ scroller, offsetTop });
    });

    return state;
};
