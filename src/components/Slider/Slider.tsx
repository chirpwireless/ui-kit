import type { SliderProps as MuiSliderProps } from '@mui/material';

import * as S from './style';

export interface SliderProps extends Omit<MuiSliderProps, 'marks' | 'orientation' | 'size' | 'color'> {
    /** Captions under the two ends of the line */
    edgeLabels?: [string, string];
}

export const Slider = ({ edgeLabels, min = 0, max = 100, ...props }: SliderProps) => (
    <S.Slider
        {...props}
        min={min}
        max={max}
        marks={
            edgeLabels
                ? [
                      { value: min, label: edgeLabels[0] },
                      { value: max, label: edgeLabels[1] },
                  ]
                : false
        }
    />
);
