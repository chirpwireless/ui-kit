import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '@mui/material';
import { fn } from 'storybook/test';

import { TextField } from '../TextField';

import { ContentModal } from './ContentModal';

const meta: Meta<typeof ContentModal> = {
    title: 'UI/ContentModal',
    component: ContentModal,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof ContentModal>;

export const Fields: Story = {
    args: {
        open: true,
        title: 'Invite user',
        subtitle: 'They get an email with a link to join the organization.',
        primaryButtonText: 'Send invite',
        onPrimaryAction: fn(),
        onSecondaryAction: fn(),
        children: (
            <Stack sx={{ gap: '16px' }}>
                <TextField label="Name" defaultValue="Anna Keller" />
                <TextField label="Email" defaultValue="anna@example.com" />
            </Stack>
        ),
    },
};
