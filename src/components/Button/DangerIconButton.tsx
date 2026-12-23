import type { ReactNode } from 'react';

import { mergeSx } from '../../helpers/merge-sx';
import { Tooltip } from '../Tooltip';

import { Button, type ButtonProps } from './Button';

const SIDE: Record<ButtonProps['size'], string> = { small: '28px', medium: '36px', big: '48px' };

export interface DangerIconButtonProps extends Omit<ButtonProps, 'variant' | 'hasIcon' | 'fullWidth' | 'children'> {
    /** The name of the action: the tooltip and the accessible name of the icon */
    label: string;
    /** The icon: 16 px in a small button, 20 px in the others */
    children: ReactNode;
}

/** The icon-only form of the `danger` button, for a row or a toolbar. */
export const DangerIconButton = ({ label, size, sx, children, ...props }: DangerIconButtonProps) => (
    <Tooltip title={label}>
        <Button
            {...props}
            aria-label={label}
            size={size}
            variant="danger"
            sx={mergeSx({ width: SIDE[size], minWidth: SIDE[size], padding: 0 }, sx)}
        >
            {children}
        </Button>
    </Tooltip>
);
