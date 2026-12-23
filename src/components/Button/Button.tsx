import type { FC } from 'react';

import { ButtonBaseProps } from '@mui/material';

import * as S from './style';

export type ButtonProps = {
    size: 'small' | 'medium' | 'big';
    /** `dangerFilled` is only for the confirm button of a destructive window; elsewhere use `danger` */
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
