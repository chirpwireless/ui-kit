import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { ActionConfirmDialog } from './ActionConfirmDialog';

const meta: Meta<typeof ActionConfirmDialog> = {
    title: 'UI/ActionConfirmDialog',
    component: ActionConfirmDialog,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof ActionConfirmDialog>;

export const Default: Story = {
    args: {
        isOpen: true,
        title: 'Restore this version?',
        subTitle: 'The current version stays in the history',
        confirmButtonText: 'Restore',
        cancelButtonText: 'Cancel',
        onConfirm: fn(),
        onCancel: fn(),
    },
};

export const Destructive: Story = {
    args: {
        isOpen: true,
        title: 'Delete this rule?',
        subTitle: 'This cannot be undone',
        confirmButtonText: 'Delete',
        cancelButtonText: 'Cancel',
        onConfirm: fn(),
        onCancel: fn(),
        isDestructive: true,
    },
};
