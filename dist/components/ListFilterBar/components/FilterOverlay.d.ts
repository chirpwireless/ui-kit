import { ReactNode } from 'react';
type Props = {
    anchor: HTMLElement;
    title: string;
    /** A list of fields is as wide as its words; a form has a width of its own. */
    variant: 'menu' | 'form';
    children: ReactNode;
    onClose(): void;
};
/** A popover at the button; a sheet at the bottom of a narrow screen. The caller returns the focus. */
export declare const FilterOverlay: ({ anchor, title, variant, children, onClose }: Props) => import('react').JSX.Element;
export {};
