import { FormControlLabel, RadioGroup, Stack } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Radio } from './Radio';

const meta: Meta<typeof Radio> = {
    title: 'UI/Radio',
    component: Radio,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Radio>;

const LABEL_SX = { margin: 0, gap: '8px' };

export const Group: Story = {
    render: () => (
        <RadioGroup defaultValue="weekdays" sx={{ gap: '8px' }}>
            <FormControlLabel sx={LABEL_SX} value="daily" control={<Radio />} label="Every day" />
            <FormControlLabel sx={LABEL_SX} value="weekdays" control={<Radio />} label="On weekdays" />
            <FormControlLabel sx={LABEL_SX} value="never" control={<Radio />} label="Never" disabled />
        </RadioGroup>
    ),
};

export const Disabled: Story = {
    render: () => (
        <Stack direction="row" sx={{ gap: '16px' }}>
            <Radio disabled slotProps={{ input: { 'aria-label': 'Empty' } }} />
            <Radio disabled checked slotProps={{ input: { 'aria-label': 'Chosen' } }} />
        </Stack>
    ),
};
