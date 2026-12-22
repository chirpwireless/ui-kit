import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack, Typography, type TypographyProps } from '@mui/material';

const meta: Meta = {
    title: 'UI/Typography',
    tags: ['autodocs'],
};

export default meta;

const VARIANTS: NonNullable<TypographyProps['variant']>[] = [
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'titleSecondary',
    'titleTertiary',
    'subtitle1',
    'body1',
    'body2',
    'paragraphPrimary',
    'paragraphSecondary',
    'paragraphAlliancePrimary',
    'paragraphAllianceSecondary',
    'button',
    'caption',
    'overline',
    'underline',
];

export const Default: StoryObj = {
    render: () => (
        <Stack sx={{ gap: 4, alignItems: 'flex-start' }}>
            {VARIANTS.map((variant) => (
                <Typography key={variant} variant={variant} component="div">
                    {`${variant} · Temperature in the server room 24.6 °C`}
                </Typography>
            ))}
        </Stack>
    ),
};
