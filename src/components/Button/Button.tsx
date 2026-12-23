import type { FC } from 'react';

import { ButtonBaseProps } from '@mui/material';

import * as S from './style';

export type ButtonProps = {
    size: 'small' | 'medium' | 'big';
    /**
     * `danger` — a destructive action on a page or in a row; `dangerFilled` — only the confirm button of the window
     * that confirms such an action
     */
    variant:
        | 'primary'
        | 'secondary'
        | 'tertiary'
        | 'icon'
        | 'text'
        | 'outlined'
        | 'sidebar'
        | 'grouped'
        | 'danger'
        | 'dangerFilled';
    fullWidth?: boolean;
    hasIcon?: boolean;
} & ButtonBaseProps;

export const Button: FC<ButtonProps> = ({ children, ...props }) => (
    <S.Button {...props} disableRipple>
        {children}
    </S.Button>
);
