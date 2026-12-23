import { Box } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { TextField } from '@chirp/ui/components/TextField';

import { Autocomplete } from './index';

const meta: Meta<typeof Autocomplete> = {
    title: 'UI/Autocomplete',
    component: Autocomplete,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Autocomplete>;

export const Default: Story = {
    render: function Render() {
        const [isOpen, setIsOpen] = useState(false);
        const [inputValue, setInputValue] = useState('');

        return (
            <Autocomplete
                fullWidth
                open={isOpen}
                freeSolo
                disabled={false}
                onOpen={() => setIsOpen(true)}
                sx={{ width: 300 }}
                onClose={() => setIsOpen(false)}
                options={['lorem', 'ipsum', 'not', 'know']}
                onChange={(_, newValue) => setInputValue(newValue as string)}
                inputValue={inputValue}
                onInputChange={(_, newInputValue) => {
                    setInputValue(newInputValue);
                }}
                renderOption={(props, option) => (
                    <li {...props} key={option as string}>
                        {String(option)}
                    </li>
                )}
                renderInput={(params) => <TextField {...params} label="Search input" placeholder="Search" />}
            />
        );
    },
};

export const GroupedLongOptions: Story = {
    render: () => (
        <Box sx={{ width: '320px' }}>
            <Autocomplete
                options={Array.from(
                    { length: 12 },
                    (_, index) => `${index + 1} Long street name of the northern district, building ${index + 1}`,
                )}
                groupBy={(option) => (parseInt(option, 10) > 6 ? 'Yard' : 'Main building')}
                renderInput={(params) => <TextField {...params} label="Address" />}
            />
        </Box>
    ),
};
