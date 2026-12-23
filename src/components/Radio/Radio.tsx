import type { RadioProps as MuiRadioProps } from '@mui/material';

import * as S from './style';

export type RadioProps = Omit<MuiRadioProps, 'icon' | 'checkedIcon' | 'disableRipple' | 'size' | 'color'>;

/** An 18 px ring without padding of its own: the gap to a label belongs to the label. */
export const Radio = (props: RadioProps) => (
    <S.Radio
        {...props}
        disableRipple
        icon={<S.Ring className="radio-ring" />}
        checkedIcon={<S.Ring className="radio-ring" isChecked />}
    />
);
