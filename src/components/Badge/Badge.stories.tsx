import Stack from '@mui/material/Stack';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { CheckIcon } from '../../icons';
import { Badge, SimpleBadge } from './index';

const meta: Meta<typeof Badge> = {
    title: 'UI/Badge',
    component: Badge,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Badge>;

export const Default: Story = {
    args: { text: 'Pinned snapshot' },
};

export const States: Story = {
    render: () => (
        <Stack direction="row" sx={{ gap: '8px' }}>
            <Badge text="Night vision" />
            <Badge text="Default" state="accent" icon={<CheckIcon aria-hidden />} />
            <Badge text="No smoke" state="disabled" />
        </Stack>
    ),
};

export const WithIcon: Story = {
    args: { text: 'Connected', icon: <CheckIcon aria-hidden /> },
};

export const LongText: Story = {
    args: { text: 'Loading dock camera, north entrance', sx: { maxWidth: '160px' } },
};

export const Simple: Story = {
    render: () => <SimpleBadge text="1209" />,
};
