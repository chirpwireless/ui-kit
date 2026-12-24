import type { Meta, StoryObj } from '@storybook/react-vite';

import { ActionDialog } from './index';

const meta: Meta<typeof ActionDialog> = {
    title: 'UI/ActionDialog',
    component: ActionDialog,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof ActionDialog>;

export const Default: Story = {
    render: () => (
        <ActionDialog isOpen title="Title" description="Description" buttonText="Confirm" onApply={() => {}} />
    ),
};

export const Failed: Story = {
    render: () => (
        <ActionDialog
            isOpen
            status="warning"
            title="Transaction failed"
            description="Access declined"
            buttonText="Try again"
            onApply={() => {}}
        />
    ),
};

export const Closable: Story = {
    render: () => (
        <ActionDialog
            isOpen
            title="Title"
            description="Description"
            buttonText="Confirm"
            onApply={() => {}}
            onClose={() => {}}
        />
    ),
};
