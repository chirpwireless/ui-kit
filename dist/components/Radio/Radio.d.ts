import { RadioProps as MuiRadioProps } from '@mui/material';
export type RadioProps = Omit<MuiRadioProps, 'icon' | 'checkedIcon' | 'disableRipple' | 'size' | 'color'>;
/** An 18 px ring without padding of its own: the gap to a label belongs to the label. */
export declare const Radio: (props: RadioProps) => import('react').JSX.Element;
