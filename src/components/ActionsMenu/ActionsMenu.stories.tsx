import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { CopyIcon, EditIcon, TrashIcon } from '../../icons';
import { Button } from '../Button';

import { ActionsMenu } from './ActionsMenu';

const meta: Meta<typeof ActionsMenu> = {
    title: 'UI/ActionsMenu',
    component: ActionsMenu,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof ActionsMenu>;

export const Default: Story = {
    args: {
        actions: [
            { icon: <CopyIcon width={20} height={20} />, label: 'Duplicate', onClick: fn() },
            { icon: <EditIcon width={20} height={20} />, label: 'Rename', onClick: fn() },
            { icon: <TrashIcon width={20} height={20} />, label: 'Delete', onClick: fn(), disabled: true },
        ],
        children: (
            <Button size="medium" variant="tertiary">
                Actions
            </Button>
        ),
    },
};
