import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box, Stack } from '@mui/material';

import { TrashIcon } from '../../icons';
import { Button } from './Button';
import { DangerIconButton } from './DangerIconButton';

const meta: Meta<typeof Button> = {
    title: 'UI/Button',
    component: Button,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Button>;

export const SmallSize: Story = {
    render: () => (
        <Stack gap={1}>
            <Button size="small" variant="primary">
                test
            </Button>
        </Stack>
    ),
};

export const BigSize: Story = {
    render: () => (
        <Stack gap={1}>
            <Button size="big" variant="primary">
                test
            </Button>
        </Stack>
    ),
};

export const PrimaryVariant: Story = {
    render: () => (
        <Stack gap={1}>
            <Button size="medium" variant="primary">
                test
            </Button>
        </Stack>
    ),
};

export const OutlinedVariant: Story = {
    render: () => (
        <Stack gap={1}>
            <Button size="medium" variant="outlined">
                test
            </Button>
        </Stack>
    ),
};

export const SecondaryVariant: Story = {
    render: () => (
        <Stack gap={1}>
            <Button size="medium" variant="secondary">
                test
            </Button>
        </Stack>
    ),
};

export const TertiaryVariant: Story = {
    render: () => (
        <Stack gap={1}>
            <Button size="medium" variant="tertiary">
                test
            </Button>
        </Stack>
    ),
};

export const TextVariant: Story = {
    render: () => (
        <Stack gap={1}>
            <Button size="medium" variant="text">
                test
            </Button>
        </Stack>
    ),
};

const SIZES = ['small', 'medium', 'big'] as const;

export const DangerVariant: Story = {
    render: () => (
        <Stack sx={{ gap: '12px' }}>
            {SIZES.map((size) => {
                const iconSize = size === 'small' ? 16 : 20;
                const icon = <TrashIcon width={iconSize} height={iconSize} aria-hidden />;

                return (
                    <Stack key={size} direction="row" sx={{ gap: '8px' }}>
                        <Button size={size} variant="danger" hasIcon>
                            {icon}
                            Delete
                        </Button>
                        <Button size={size} variant="danger">
                            Delete
                        </Button>
                        <DangerIconButton size={size} label="Delete">
                            {icon}
                        </DangerIconButton>
                        <Button size={size} variant="danger" disabled>
                            Delete
                        </Button>
                    </Stack>
                );
            })}
        </Stack>
    ),
};

export const DangerFilledVariant: Story = {
    render: () => (
        <Button size="medium" variant="dangerFilled">
            Delete
        </Button>
    ),
};

export const FullWidth: Story = {
    render: () => (
        <Box width="400px" bgcolor="gray" p={2}>
            <Stack gap={1}>
                <Button size="medium" variant="primary" fullWidth>
                    test
                </Button>
            </Stack>
        </Box>
    ),
};
