import { InputLabel as MuiInputLabel, SxProps, Theme } from '@mui/material';
import { ReactNode } from 'react';

import { mergeSx } from '../../../../helpers/merge-sx';
import { fieldLabel } from '../../../../styles/field';

type Props = {
    label: ReactNode;
    labelId?: string;
    className?: string;
    sx?: SxProps<Theme>;
};

export const InputLabel: React.FC<Props> = ({ labelId, label, className, sx }) => {
    return (
        <MuiInputLabel
            id={labelId}
            shrink
            className={className}
            sx={mergeSx((theme) => ({ ...fieldLabel(theme), top: 0 }), sx)}
        >
            {label}
        </MuiInputLabel>
    );
};
