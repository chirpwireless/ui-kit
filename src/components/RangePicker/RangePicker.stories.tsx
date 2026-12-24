import { Stack } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type MouseEvent } from 'react';
import { DateRange, Range } from 'react-date-range';
import 'react-date-range/dist/styles.css';

import { Checkmark } from '../../icons';
import { Button } from '../Button';
import { RangePickerWrapper } from './RangePickerWrapper';
import { CalendarQuickSelect, CalendarQuickSelectButton, CalendarQuickSelectItem, RangePickerMenu } from './style';
import { MAX_DATE_OF_DATE_FILTER, MIN_DATE_OF_DATE_FILTER } from './constants';

const meta: Meta<typeof RangePickerWrapper> = {
    title: 'UI/RangePicker',
    component: RangePickerWrapper,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof RangePickerWrapper>;

const INITIAL_RANGE: Range = {
    startDate: MIN_DATE_OF_DATE_FILTER,
    endDate: MAX_DATE_OF_DATE_FILTER,
    key: 'selection',
};

export const Default: Story = {
    render: function Render() {
        const [range, setRange] = useState<Range>(INITIAL_RANGE);

        return (
            <RangePickerWrapper>
                <DateRange
                    ranges={[range]}
                    onChange={({ selection }) => setRange(selection)}
                    minDate={MIN_DATE_OF_DATE_FILTER}
                    maxDate={MAX_DATE_OF_DATE_FILTER}
                    months={1}
                    direction="horizontal"
                    moveRangeOnFirstSelection={false}
                />
            </RangePickerWrapper>
        );
    },
};

const PERIODS = ['today', 'last week', 'last month'];

export const WithReadyPeriods: Story = {
    render: function Render() {
        const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
        const [period, setPeriod] = useState<string | undefined>('last week');
        const [range, setRange] = useState<Range>(INITIAL_RANGE);

        return (
            <>
                <Button
                    size="medium"
                    variant="secondary"
                    onClick={(event: MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget)}
                >
                    Choose period
                </Button>
                <RangePickerMenu open={Boolean(anchorEl)} anchorEl={anchorEl} onClose={() => setAnchorEl(null)}>
                    <Stack direction="row" sx={{ gap: '24px' }}>
                        <RangePickerWrapper>
                            <DateRange
                                ranges={[range]}
                                onChange={({ selection }) => {
                                    setRange(selection);
                                    setPeriod(undefined);
                                }}
                                minDate={MIN_DATE_OF_DATE_FILTER}
                                maxDate={MAX_DATE_OF_DATE_FILTER}
                                months={1}
                                direction="horizontal"
                            />
                        </RangePickerWrapper>
                        <CalendarQuickSelect>
                            {PERIODS.map((name) => (
                                <CalendarQuickSelectItem key={name}>
                                    <CalendarQuickSelectButton
                                        selected={name === period}
                                        onClick={() => setPeriod(name)}
                                    >
                                        {name}
                                        {name === period ? <Checkmark /> : null}
                                    </CalendarQuickSelectButton>
                                </CalendarQuickSelectItem>
                            ))}
                        </CalendarQuickSelect>
                    </Stack>
                </RangePickerMenu>
            </>
        );
    },
};
