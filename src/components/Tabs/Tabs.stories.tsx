import { Box } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { TabsContainer } from './style';
import { Tabs } from './Tabs';

const meta: Meta<typeof Tabs> = {
    title: 'UI/Tabs',
    component: Tabs,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
    render: function Render() {
        const [activeTab, setActiveTab] = useState('One');

        return <Tabs items={['One', 'Two', 'Three']} activeTab={activeTab} setActiveTab={setActiveTab} />;
    },
};

export const WithCounts: Story = {
    render: function Render() {
        const [activeTab, setActiveTab] = useState('One');

        return (
            <Tabs
                items={['One', 'Two', 'Three']}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                counts={{ One: 3, Two: 12 }}
            />
        );
    },
};

export const InBar: Story = {
    render: function Render() {
        const [activeTab, setActiveTab] = useState('Overview');

        return (
            <TabsContainer>
                <Tabs
                    items={['Overview', 'Devices', 'Alarms']}
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    counts={{ Devices: 12, Alarms: 3 }}
                />
            </TabsContainer>
        );
    },
};

export const Scrollable: Story = {
    render: function Render() {
        const [activeTab, setActiveTab] = useState('Overview');

        return (
            <Box sx={{ width: '320px' }}>
                <Tabs
                    items={['Overview', 'Devices', 'Alarms', 'Connections', 'Settings', 'History']}
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    variant="scrollable"
                    sx={{ minWidth: 0 }}
                />
            </Box>
        );
    },
};
