import Stack from '@mui/material/Stack';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { AddPhoto } from './AddPhoto';

const meta: Meta<typeof AddPhoto> = {
    title: 'UI/AddPhoto',
    component: AddPhoto,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof AddPhoto>;

const TEXT = {
    title: 'Add device photo',
    hint: 'PNG or JPG, best under 5 MB',
    action: 'Drag and drop or browse',
    onFiles: () => undefined,
};
const ERROR = "The photo wasn't uploaded. Try again.";

export const Default: Story = {
    args: { ...TEXT, sx: { width: '400px' } },
};

export const States: Story = {
    render: () => (
        <Stack sx={{ gap: '16px', width: '400px' }}>
            <AddPhoto {...TEXT} />
            <AddPhoto {...TEXT} error={ERROR} />
            <AddPhoto {...TEXT} disabled />
        </Stack>
    ),
};

export const Compact: Story = {
    render: () => (
        <Stack direction="row" sx={{ gap: '16px' }}>
            <AddPhoto {...TEXT} isCompact />
            <AddPhoto {...TEXT} isCompact error={ERROR} />
            <AddPhoto {...TEXT} isCompact disabled />
        </Stack>
    ),
};
