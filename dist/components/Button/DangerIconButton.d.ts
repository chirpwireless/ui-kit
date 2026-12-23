import { ReactNode } from 'react';
import { ButtonProps } from './Button';
export interface DangerIconButtonProps extends Omit<ButtonProps, 'variant' | 'hasIcon' | 'fullWidth' | 'children'> {
    /** The name of the action: the tooltip and the accessible name of the icon */
    label: string;
    /** The icon: 16 px in a small button, 20 px in the others */
    children: ReactNode;
}
/** The icon-only form of the `danger` button, for a row or a toolbar. */
export declare const DangerIconButton: ({ label, size, sx, children, ...props }: DangerIconButtonProps) => import('react').JSX.Element;
