import { Children, type FC, type ReactNode } from 'react';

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

const isText = (node: ReactNode): node is string | number => typeof node === 'string' || typeof node === 'number';

/** Puts neighbouring text into one label, so `Save {count}` stays one phrase; icons stay as they are. */
const withLabels = (children: ReactNode) => {
    const parts: ReactNode[] = [];

    Children.toArray(children).forEach((node) => {
        const last = parts[parts.length - 1];

        if (isText(node) && isText(last)) {
            parts[parts.length - 1] = `${last}${node}`;
        } else {
            parts.push(node);
        }
    });

    return parts.map((part, index) =>
        isText(part) && String(part).trim() ? <S.Label key={index}>{part}</S.Label> : part,
    );
};

export const Button: FC<ButtonProps> = ({ children, ...props }) => (
    <S.Button {...props} disableRipple>
        {withLabels(children)}
    </S.Button>
);
