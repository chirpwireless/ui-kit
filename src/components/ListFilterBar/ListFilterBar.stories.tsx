import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { ListFilterBar } from './ListFilterBar';
import type { AppliedFilter, FilterField, QuickChip } from './types';

const MODELS = ['AM319', 'EM300-TH', 'EM310-UDL', 'EM500-CO2', 'UG65', 'VS121', 'WS101', 'WS202', 'WS301', 'WT101'];

const FIELDS: FilterField[] = [
    {
        kind: 'multi',
        id: 'application',
        label: 'Application',
        options: [
            { value: 'default', label: 'Default' },
            { value: 'greenhouse', label: 'Greenhouse' },
            { value: 'cold-storage', label: 'Cold storage' },
        ],
    },
    {
        kind: 'multi',
        id: 'model',
        label: 'Model',
        options: MODELS.map((model) => ({ value: model, label: `Milesight ${model}` })),
        searchPlaceholder: 'Search models',
    },
];

const CHIPS: QuickChip[] = [
    { id: 'silent', label: 'Silent', count: 25, hint: 'The last reading is older than three intervals' },
    { id: 'no_data', label: 'No data', count: 1240 },
];

const meta: Meta<typeof ListFilterBar> = {
    title: 'UI/ListFilterBar',
    component: ListFilterBar,
    parameters: {
        layout: 'padded',
    },
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof ListFilterBar>;

type InteractiveProps = {
    fields?: FilterField[];
    chips?: QuickChip[];
    initial?: AppliedFilter[];
};

const Interactive = ({ fields = FIELDS, chips = CHIPS, initial = [] }: InteractiveProps) => {
    const [search, setSearch] = useState('');
    const [activeChips, setActiveChips] = useState<string[]>([]);
    const [applied, setApplied] = useState(initial);

    const handleChipToggle = (id: string) =>
        setActiveChips((now) => (now.includes(id) ? now.filter((item) => item !== id) : [...now, id]));

    const handleClear = () => {
        setSearch('');
        setActiveChips([]);
        setApplied([]);
    };

    return (
        <ListFilterBar
            search={search}
            searchPlaceholder="Search by name, EUI or device ID"
            searchMaxLength={32}
            chips={chips}
            activeChips={activeChips}
            fields={fields}
            applied={applied}
            maxValues={5}
            onSearchChange={setSearch}
            onChipToggle={handleChipToggle}
            onAppliedChange={setApplied}
            onClear={handleClear}
        />
    );
};

export const Default: Story = {
    render: () => <Interactive />,
};

export const WithFilters: Story = {
    render: () => (
        <Interactive
            initial={[
                { kind: 'multi', field: 'application', values: ['greenhouse'] },
                { kind: 'multi', field: 'model', values: MODELS.slice(0, 4) },
            ]}
        />
    ),
};

export const UnavailableValues: Story = {
    render: () => (
        <Interactive
            initial={[
                { kind: 'multi', field: 'application', values: ['removed'], unavailable: ['removed'] },
                { kind: 'multi', field: 'model', values: ['AM319', 'removed'], unavailable: ['removed'] },
            ]}
        />
    ),
};

export const OptionsNotLoaded: Story = {
    render: () => (
        <Interactive
            fields={FIELDS.map((field) => ({ ...field, options: undefined }))}
            chips={CHIPS.map((chip) => ({ ...chip, count: undefined }))}
            initial={[{ kind: 'multi', field: 'model', values: ['AM319'] }]}
        />
    ),
};
