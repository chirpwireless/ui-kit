import type { ReactNode } from 'react';

import { mergeSx } from '../../helpers/merge-sx';
import { Tooltip } from '../Tooltip';

import { Button, type ButtonProps } from './Button';

const SIDE: Record<ButtonProps['size'], string> = { small: '28px', medium: '36px', big: '48px' };
const ICON: Record<ButtonProps['size'], string> = { small: '16px', medium: '20px', big: '20px' };

export interface DangerIconButtonProps extends Omit<ButtonProps, 'variant' | 'hasIcon' | 'fullWidth' | 'children'> {
    /** The name of the action: the tooltip and the accessible name of the icon */
    label: string;
    /** The icon; the button sets its size */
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
            sx={mergeSx(
                {
                    width: SIDE[size],
                    minWidth: SIDE[size],
                    padding: 0,
                    '& svg': { width: ICON[size], height: ICON[size] },
                },
                sx,
            )}
        >
            {children}
        </Button>
    </Tooltip>
);
