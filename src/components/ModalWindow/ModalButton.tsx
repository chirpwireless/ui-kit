import { CircularProgress } from '@mui/material';

import { Button, type ButtonProps } from '../Button';
import { Label } from '../Button/style';

import * as S from './style';

type Props = Omit<ButtonProps, 'size' | 'fullWidth'> & { isLoading?: boolean };

export const ModalButton = ({ children, isLoading = false, ...props }: Props) => (
    <Button {...props} size="medium" fullWidth>
        <S.Label>
            {isLoading ? (
                <S.LoaderSlot>
                    <CircularProgress size={12} color="inherit" />
                </S.LoaderSlot>
            ) : null}
            <Label>{children}</Label>
        </S.Label>
    </Button>
);
