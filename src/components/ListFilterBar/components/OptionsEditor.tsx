import { Stack, Typography } from '@mui/material';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Button } from '../../Button';
import { Checkbox } from '../../Checkbox';
import { SearchInput } from '../../SearchInput';
import { Skeleton } from '../../Skeleton';

import { OPTION_HEIGHT } from '../sizes';
import * as S from '../style';
import type { AppliedMultiFilter, EditorProps, MultiFilterField } from '../types';

const SEARCHABLE_FROM = 9;
const LOADING_ROWS = 3;

const availableValues = ({ values, unavailable = [] }: Partial<AppliedMultiFilter> = {}) =>
    (values ?? []).filter((value) => !unavailable.includes(value));

export const OptionsEditor = ({
    field,
    current,
    maxValues,
    onApply,
}: EditorProps<MultiFilterField, AppliedMultiFilter>) => {
    const { t } = useTranslation('uiKit', { keyPrefix: 'ListFilterBar' });
    const [picked, setPicked] = useState(() => availableValues(current));
    const [query, setQuery] = useState('');
    // The first ones stay: a refresh of the page must not move the rows under the pointer.
    const [options, setOptions] = useState(field.options);

    if (!options && field.options) {
        setOptions(field.options);
        // Only now is it known which of the applied values are gone, and nothing could be ticked before.
        setPicked(availableValues(current));
    }

    const isSearchable = options !== undefined && options.length >= SEARCHABLE_FROM;
    const needle = query.trim().toLowerCase();
    const shown = options?.filter(({ label }) => label.toLowerCase().includes(needle)) ?? [];
    const isFull = picked.length >= maxValues;

    const handleToggle = (value: string) =>
        setPicked((now) => (now.includes(value) ? now.filter((item) => item !== value) : [...now, value]));

    return (
        <Stack sx={{ gap: 3 }}>
            <Typography variant="subtitle1" sx={{ color: 'neutral.primary' }}>
                {field.label}
            </Typography>
            {isSearchable && (
                <SearchInput
                    autoFocus
                    size="small"
                    sx={{ width: '100%' }}
                    value={query}
                    onChange={setQuery}
                    placeholder={field.searchPlaceholder ?? t('Search')}
                />
            )}
            <S.OptionList role="group" aria-label={field.label}>
                {options === undefined &&
                    Array.from({ length: LOADING_ROWS }, (_, row) => (
                        <Skeleton key={row} sx={{ height: (theme) => theme.spacing(OPTION_HEIGHT) }} />
                    ))}
                {shown.map(({ value, label }, index) => {
                    const isPicked = picked.includes(value);

                    return (
                        <S.OptionRow key={value}>
                            <Checkbox
                                autoFocus={!isSearchable && index === 0}
                                checked={isPicked}
                                disabled={isFull && !isPicked}
                                onChange={() => handleToggle(value)}
                            />
                            <Typography variant="body1" sx={{ color: 'neutral.primary', overflowWrap: 'anywhere' }}>
                                {label}
                            </Typography>
                        </S.OptionRow>
                    );
                })}
                {options !== undefined && shown.length === 0 && (
                    <Typography variant="body2" sx={{ color: 'neutral.grey5' }}>
                        {t('Nothing matches “{{query}}”', { query: query.trim() })}
                    </Typography>
                )}
            </S.OptionList>
            {isFull && (
                <Typography variant="caption" role="status" sx={{ color: 'neutral.grey5' }}>
                    {t('Up to {{limit}} values', { limit: maxValues })}
                </Typography>
            )}
            <Button
                size="medium"
                variant="primary"
                fullWidth
                onClick={() => onApply({ kind: 'multi', field: field.id, values: picked })}
            >
                {t('Apply')}
            </Button>
        </Stack>
    );
};
