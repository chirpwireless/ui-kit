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
const withLabels = (children: ReactNode) =>
    Children.toArray(children)
        .reduce<ReactNode[][]>((groups, node) => {
            const last = groups[groups.length - 1];

            if (last && isText(node) && isText(last[0])) {
                last.push(node);
            } else {
                groups.push([node]);
            }

            return groups;
        }, [])
        .map((group, index) => (isText(group[0]) ? <S.Label key={index}>{group}</S.Label> : group[0]));

export const Button: FC<ButtonProps> = ({ children, ...props }) => (
    <S.Button {...props} disableRipple>
        {withLabels(children)}
    </S.Button>
);
