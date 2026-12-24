import { SxProps } from '@mui/material';
import { FC } from 'react';
interface StepperProps {
    activeStep: number;
    /** Makes the dots buttons; they stand 8 px apart instead of 4 to be easier to hit */
    handleSetStep?: (step: number) => void;
    steps: number[];
    sx?: SxProps;
}
export declare const Stepper: FC<StepperProps>;
export {};
