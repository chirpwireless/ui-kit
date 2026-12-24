import { Box, Stack, IconButton, useTheme, SxProps } from '@mui/material';
import { FC } from 'react';

import { mergeSx } from '../../helpers/merge-sx';
import { StepIcon } from '../../icons';
import { chirpPalette } from '../../theme/palette';

const DOT = 4;

interface StepperProps {
    activeStep: number;
    /** Makes the dots buttons; they stand 8 px apart instead of 4 to be easier to hit */
    handleSetStep?: (step: number) => void;
    steps: number[];
    sx?: SxProps;
}

export const Stepper: FC<StepperProps> = ({ activeStep, handleSetStep, steps, sx }) => {
    const theme = useTheme();
    const palette = chirpPalette(theme);
    const hoverColor = palette.primaryColors.accentLight2 ?? palette.primaryColors.accentLight;

    if (!steps?.length) {
        return null;
    }

    return (
        <Stack
            direction="row"
            sx={mergeSx(
                {
                    height: '24px',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: '32px',
                },
                sx,
            )}
        >
            {steps.map((step) => {
                const color = activeStep === step ? palette.primaryColors.accent : palette.neutral.grey4;

                return handleSetStep ? (
                    <IconButton
                        key={step}
                        aria-label={String(step)}
                        aria-current={activeStep === step ? 'step' : undefined}
                        sx={{
                            color,
                            width: '12px',
                            height: '24px',
                            borderRadius: '4px',
                            padding: '0',
                            '&:hover': { backgroundColor: hoverColor },
                        }}
                        onClick={() => handleSetStep(step)}
                    >
                        <StepIcon width={DOT} height={DOT} aria-hidden />
                    </IconButton>
                ) : (
                    <Box key={step} component="span" sx={{ display: 'flex', color, mx: '2px' }}>
                        <StepIcon width={DOT} height={DOT} aria-hidden />
                    </Box>
                );
            })}
        </Stack>
    );
};
