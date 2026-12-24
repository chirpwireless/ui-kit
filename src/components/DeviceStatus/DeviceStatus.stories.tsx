import Stack from '@mui/material/Stack';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { DeviceStatus } from './DeviceStatus';

const meta: Meta<typeof DeviceStatus> = {
    title: 'UI/DeviceStatus',
    component: DeviceStatus,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof DeviceStatus>;

const CHARGES = [100, 82, 54, 38, 12, 0];

export const Default: Story = {
    args: { isOnline: true, label: 'Online', charge: 82 },
};

export const Charge: Story = {
    render: () => (
        <Stack sx={{ gap: '12px' }}>
            {CHARGES.map((charge) => (
                <DeviceStatus key={charge} isOnline label="Online" charge={charge} />
            ))}
        </Stack>
    ),
};

export const Connection: Story = {
    render: () => (
        <Stack sx={{ gap: '12px' }}>
            <DeviceStatus isOnline label="Online" />
            <DeviceStatus isOnline={false} label="Last seen 2 days ago" />
            <DeviceStatus isOnline={false} label="Last seen 2 days ago" charge={54} />
            <DeviceStatus isOnline={false} label="No data yet" />
        </Stack>
    ),
};

export const IconOnly: Story = {
    render: () => (
        <Stack direction="row" sx={{ gap: '12px' }}>
            <DeviceStatus isIconOnly isOnline label="Online" charge={82} />
            <DeviceStatus isIconOnly isOnline label="Online" charge={12} />
            <DeviceStatus isIconOnly isOnline label="Online" />
            <DeviceStatus isIconOnly isOnline={false} label="Last seen 2 days ago" />
            <DeviceStatus isIconOnly isOnline={false} label="Last seen 2 days ago" charge={54} />
        </Stack>
    ),
};
