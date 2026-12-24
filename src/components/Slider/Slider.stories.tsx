import { Stack } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Slider } from './Slider';

const meta: Meta<typeof Slider> = {
    title: 'UI/Slider',
    component: Slider,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Slider>;

const percent = (value: number) => `${value}%`;

export const Default: Story = {
    render: () => (
        <Stack sx={{ gap: '32px', width: '320px' }}>
            <Slider
                aria-label="Brightness"
                defaultValue={25}
                edgeLabels={['0%', '100%']}
                valueLabelDisplay="auto"
                valueLabelFormat={percent}
            />
            <Slider aria-label="Brightness" defaultValue={25} disabled />
        </Stack>
    ),
};
