import type { Meta, StoryObj } from '@storybook/react-vite';

import { TextField } from './TextField';

const meta: Meta<typeof TextField> = {
    title: 'UI/TextField',
    component: TextField,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof TextField>;

export const Default: Story = {
    render: () => <TextField label="Default" placeholder="Input" />,
};

export const Disabled: Story = {
    render: () => <TextField label="Disabled" disabled placeholder="Input" />,
};

export const Error: Story = {
    render: () => <TextField label="Error" error />,
};

export const Textarea: Story = {
    render: () => <TextField multiline rows={4} placeholder="Description" label="Description" />,
};

export const DisabledTextarea: Story = {
    render: () => <TextField label="Disabled" multiline disabled />,
};

export const ErrorWithMessage: Story = {
    render: () => <TextField label="Device name" defaultValue="Leak sensor" error helperText="This name is taken" />,
};
