import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { BaseModal } from './BaseModal';

const close = fn();

const meta: Meta<typeof BaseModal> = {
    title: 'UI/BaseModal',
    component: BaseModal,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof BaseModal>;

export const Default: Story = {
    args: {
        open: true,
        customMaxWidth: '450px',
        title: 'Restore this version?',
        subtitle: 'The current version stays in the history',
        primaryButtonText: 'Restore',
        onPrimaryAction: fn(),
        onSecondaryAction: fn(),
    },
};

export const Destructive: Story = {
    args: {
        open: true,
        customMaxWidth: '450px',
        title: 'Delete this rule?',
        subtitle: 'This cannot be undone',
        primaryButtonText: 'Delete',
        onPrimaryAction: fn(),
        onSecondaryAction: fn(),
        isDestructive: true,
    },
};

export const ClosedByMainButton: Story = {
    args: {
        open: true,
        size: 'content',
        title: 'Connection token',
        primaryButtonText: 'Done',
        onPrimaryAction: close,
        onClose: close,
    },
};

export const MainButtonDisabled: Story = {
    args: {
        ...ClosedByMainButton.args,
        disabledPrimaryButton: true,
    },
};

export const Steps: Story = {
    args: {
        open: true,
        size: 'content',
        title: 'Add new client',
        subtitle: 'General info',
        steps: [1, 2, 3],
        activeStep: 2,
        primaryButtonText: 'Next',
        onPrimaryAction: fn(),
        onSecondaryAction: fn(),
        onBack: fn(),
    },
};

export const UnsavedInput: Story = {
    args: {
        open: true,
        size: 'content',
        title: 'Edit device',
        primaryButtonText: 'Save',
        onPrimaryAction: fn(),
        onClose: close,
        hasUnsavedInput: true,
    },
};

export const Saving: Story = {
    args: {
        ...UnsavedInput.args,
        isLoading: true,
    },
};

export const NoButtons: Story = {
    args: {
        open: true,
        size: 'content',
        title: 'Your account is blocked',
        text: 'Once it is unblocked, full access is restored.',
        actions: null,
    },
};
