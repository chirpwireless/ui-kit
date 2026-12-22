import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { InlineAlert } from './InlineAlert';

const meta: Meta<typeof InlineAlert> = {
    title: 'UI/InlineAlert',
    component: InlineAlert,
    parameters: {
        layout: 'padded',
    },
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof InlineAlert>;

export const Warning: Story = {
    args: {
        title: 'Payment is 3 days overdue',
        children: 'Devices keep sending data until 28 December.',
        action: { label: 'Pay now', onClick: fn() },
        secondaryAction: { label: 'Remind me later', onClick: fn() },
    },
};

export const Alert: Story = {
    args: {
        tone: 'alert',
        title: 'Recording settings were not saved',
        children: 'The camera did not answer. Try again.',
        action: { label: 'Try again', onClick: fn() },
    },
};

export const Neutral: Story = {
    args: {
        tone: 'neutral',
        title: 'Update v10.1.5 is available for this gateway',
        children: 'It takes about 5 minutes; data is kept.',
        action: { label: 'Update', onClick: fn() },
    },
};

export const TitleOnly: Story = {
    args: { tone: 'neutral', title: 'Data for today is still being collected', icon: null },
};
