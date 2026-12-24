import Stack from '@mui/material/Stack';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { StatusPill } from './StatusPill';

const meta: Meta<typeof StatusPill> = {
    title: 'UI/StatusPill',
    component: StatusPill,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof StatusPill>;

export const Default: Story = {
    args: { tone: 'success', children: 'Paid' },
};

export const Tones: Story = {
    render: () => (
        <Stack direction="row" sx={{ gap: '8px' }}>
            <StatusPill tone="success">Paid</StatusPill>
            <StatusPill tone="warning">Due in 3 days</StatusPill>
            <StatusPill tone="alert">Overdue</StatusPill>
            <StatusPill tone="neutral">Draft</StatusPill>
        </Stack>
    ),
};
