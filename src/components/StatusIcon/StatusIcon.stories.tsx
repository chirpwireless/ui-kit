import { Stack } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { StatusIcon, type StatusIconType } from './StatusIcon';

const meta: Meta<typeof StatusIcon> = {
    title: 'UI/StatusIcon',
    component: StatusIcon,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof StatusIcon>;

const TYPES: StatusIconType[] = ['accent', 'success', 'warning', 'delete', 'refused'];

export const Types: Story = {
    render: () => (
        <Stack direction="row" sx={{ gap: '24px' }}>
            {TYPES.map((type) => (
                <StatusIcon key={type} type={type} />
            ))}
        </Stack>
    ),
};
