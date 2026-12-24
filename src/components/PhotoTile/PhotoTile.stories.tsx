import Stack from '@mui/material/Stack';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { PhotoTile } from './PhotoTile';

const meta: Meta<typeof PhotoTile> = {
    title: 'UI/PhotoTile',
    component: PhotoTile,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof PhotoTile>;

const PHOTO = `data:image/svg+xml,${encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240"><rect width="320" height="240" fill="#31466b"/><circle cx="235" cy="70" r="28" fill="#ffd262"/><path d="M0 240V180L90 100L170 180L230 130L320 200V240Z" fill="#17233b"/></svg>',
)}`;
const SIZE = { width: '168px', height: '168px' };
const remove = () => undefined;

export const Default: Story = {
    args: { src: PHOTO, alt: 'Device', removeLabel: 'Delete photo', onRemove: remove, sx: SIZE },
};

export const States: Story = {
    render: () => (
        <Stack direction="row" sx={{ gap: '16px' }}>
            <PhotoTile src={PHOTO} alt="Device" removeLabel="Delete photo" onRemove={remove} sx={SIZE} />
            <PhotoTile
                src={PHOTO}
                alt="Device"
                removeLabel="Cancel upload"
                onRemove={remove}
                uploadingLabel="Uploading photo"
                sx={SIZE}
            />
            <PhotoTile src={PHOTO} alt="Device" sx={SIZE} />
        </Stack>
    ),
};
