import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { StatusModal } from './StatusModal';

const meta: Meta<typeof StatusModal> = {
    title: 'UI/StatusModal',
    component: StatusModal,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    args: {
        open: true,
        onPrimaryAction: fn(),
    },
};

export default meta;

type Story = StoryObj<typeof StatusModal>;

export const OneButton: Story = {
    args: {
        status: 'success',
        title: 'Device added',
        children: 'Leak sensor in the kitchen is online and sends data.',
        primaryButtonText: 'Close',
    },
};

export const Question: Story = {
    args: {
        status: 'warning',
        title: 'Pause monitoring?',
        subtitle: 'Main building',
        children: 'Alarms do not arrive while monitoring is paused.',
        primaryButtonText: 'Pause',
        onSecondaryAction: fn(),
    },
};

export const Destructive: Story = {
    args: {
        status: 'delete',
        title: 'Delete this rule?',
        children: 'This cannot be undone.',
        primaryButtonText: 'Delete',
        onSecondaryAction: fn(),
        isDestructive: true,
    },
};

export const LongLabels: Story = {
    args: {
        status: 'refused',
        title: 'Access has ended',
        children: 'The organization owner closed your view of their account.',
        primaryButtonText: 'Request access again',
        secondaryButtonText: 'Back to all accounts',
        onSecondaryAction: fn(),
    },
};
