import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { LogoutIcon } from '../../icons';
import { Button } from '../Button';
import { FloatingBanner } from './FloatingBanner';

const page = (rows: number) => (
    <Stack sx={{ gap: '8px', padding: '16px' }}>
        {Array.from({ length: rows }, (_, index) => (
            <Typography key={index} variant="body1" sx={{ padding: '12px', color: 'neutral.primary' }}>
                {index === rows - 1 ? 'Last device on the page' : `Leak sensor ${index + 1}`}
            </Typography>
        ))}
    </Stack>
);

const meta: Meta<typeof FloatingBanner> = {
    title: 'UI/FloatingBanner',
    component: FloatingBanner,
    parameters: {
        layout: 'fullscreen',
    },
    tags: ['autodocs'],
    args: {
        title: 'Third-party view mode',
        detail: 'Edit',
        children: (
            <Button variant="secondary" size="small" sx={{ gap: '4px' }} onClick={fn()}>
                <LogoutIcon width={16} height={16} />
                Exit
            </Button>
        ),
    },
};

export default meta;

type Story = StoryObj<typeof FloatingBanner>;

const inPage = (rows: number): Story['render'] =>
    function Page(args) {
        return (
            <Stack sx={{ height: '360px', overflowY: 'auto' }}>
                {page(rows)}
                <FloatingBanner {...args} />
            </Stack>
        );
    };

export const LongPage: Story = {
    render: inPage(12),
};

export const ShortPage: Story = {
    render: inPage(2),
};
