import { SliderProps as MuiSliderProps } from '@mui/material';
export interface SliderProps extends Omit<MuiSliderProps, 'marks' | 'orientation' | 'size' | 'color'> {
    /** Captions under the two ends of the line */
    edgeLabels?: [string, string];
}
export declare const Slider: ({ edgeLabels, min, max, ...props }: SliderProps) => import('react').JSX.Element;
