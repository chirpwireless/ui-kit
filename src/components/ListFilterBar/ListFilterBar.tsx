import { Box, Stack, Typography } from '@mui/material';
import { Fragment, useId, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useTranslation } from 'react-i18next';

import { PlusIcon } from '../../icons';
import { Button } from '../Button';
import { FilterItem } from '../FilterItem';
import { SearchInput } from '../SearchInput';
import { Tooltip } from '../Tooltip';

import { FieldMenu } from './components/FieldMenu';
import { FilterOverlay } from './components/FilterOverlay';
import { FilterPhrase } from './components/FilterPhrase';
import { FILTER_KINDS } from './filterKinds';
import { isSearchTooLong } from './searchLength';
import { SEARCH_WIDTH } from './sizes';
import * as S from './style';
import type { AppliedFilter, ListFilterBarProps, QuickChip } from './types';

type OpenOverlay = {
    opener: HTMLElement;
    /** Absent while the person chooses what to filter by. */
    field?: string;
};

const NO_CHIPS: QuickChip[] = [];
const NO_IDS: string[] = [];

export const ListFilterBar = ({
    search,
    searchPlaceholder,
    searchMaxLength,
    chips = NO_CHIPS,
    activeChips = NO_IDS,
    fields,
    applied,
    maxValues,
    onSearchChange,
    onChipToggle,
    onAppliedChange,
    onClear,
}: ListFilterBarProps) => {
    const { t, i18n } = useTranslation('uiKit', { keyPrefix: 'ListFilterBar' });
    const searchRef = useRef<HTMLInputElement>(null);
    const addButtonRef = useRef<HTMLButtonElement>(null);
    const hintId = useId();
    const [open, setOpen] = useState<OpenOverlay | null>(null);

    const hasPhrases = applied.length > 0;
    const isFiltered = hasPhrases || activeChips.length > 0 || search.trim() !== '';
    const openField = fields.find(({ id }) => id === open?.field);
    const searchError = isSearchTooLong(search, searchMaxLength)
        ? t('Too long, not applied (up to {{limit}} characters)', { limit: searchMaxLength })
        : undefined;

    // The overlay holds the focus until it is gone, so it goes first.
    const closeAndFocus = (target: HTMLElement | null | undefined) => {
        flushSync(() => setOpen(null));
        target?.focus();
    };

    const handleApply = (filter: AppliedFilter) => {
        const others = applied.filter(({ field }) => field !== filter.field);

        if (FILTER_KINDS[filter.kind].isEmpty(filter)) {
            closeAndFocus(addButtonRef.current);
            onAppliedChange(others);

            return;
        }

        const isChange = others.length < applied.length;

        closeAndFocus(open?.opener);
        onAppliedChange(
            isChange ? applied.map((item) => (item.field === filter.field ? filter : item)) : [...applied, filter],
        );
    };

    const handleRemove = (field: string) => {
        addButtonRef.current?.focus();
        onAppliedChange(applied.filter((item) => item.field !== field));
    };

    const handleClear = () => {
        (addButtonRef.current ?? searchRef.current)?.focus();
        onClear();
    };

    const Editor = openField && FILTER_KINDS[openField.kind].Editor;

    return (
        <Stack direction="row" sx={{ flexWrap: 'wrap', alignItems: 'center', gap: 2 }}>
            {/* Taking the whole line sends the phrases to the next one, and the button after them stays the same element. */}
            <Stack
                direction="row"
                sx={{
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: 2,
                    flexBasis: { xs: '100%', md: hasPhrases ? '100%' : 'auto' },
                }}
            >
                <SearchInput
                    inputRef={searchRef}
                    size="small"
                    value={search}
                    onChange={onSearchChange}
                    placeholder={searchPlaceholder}
                    errorText={searchError}
                    sx={(theme) => ({ width: { xs: '100%', md: theme.spacing(SEARCH_WIDTH) } })}
                />
                {chips.length > 0 && (
                    <Stack
                        role="group"
                        aria-label={t('Quick filters')}
                        direction="row"
                        sx={{ flexWrap: 'wrap', gap: 2 }}
                    >
                        {chips.map(({ id, label, count, hint }) => (
                            <Fragment key={id}>
                                {/* The next row of the header is right below: the hint must neither cover it nor catch its clicks. */}
                                <Tooltip title={hint ?? ''} describeChild placement="top" disableInteractive>
                                    <FilterItem
                                        label={label}
                                        checked={activeChips.includes(id)}
                                        aria-describedby={hint && `${hintId}-${id}`}
                                        onChange={() => onChipToggle?.(id)}
                                        endAdornmentText={
                                            count === undefined
                                                ? undefined
                                                : new Intl.NumberFormat(i18n.language).format(count)
                                        }
                                    />
                                </Tooltip>
                                {hint && (
                                    <span hidden id={`${hintId}-${id}`}>
                                        {hint}
                                    </span>
                                )}
                            </Fragment>
                        ))}
                    </Stack>
                )}
            </Stack>
            {hasPhrases && (
                <Box role="group" aria-label={t('Applied filters')} sx={{ display: 'contents' }}>
                    {applied.map((filter) => {
                        const field = fields.find(({ id }) => id === filter.field);

                        if (!field) return null;

                        const kind = FILTER_KINDS[filter.kind];

                        return (
                            <FilterPhrase
                                key={filter.field}
                                text={kind.describe(filter, field, t)}
                                isUnavailable={kind.isUnavailable(filter)}
                                onEdit={({ currentTarget }) => setOpen({ opener: currentTarget, field: filter.field })}
                                onRemove={() => handleRemove(filter.field)}
                            />
                        );
                    })}
                </Box>
            )}
            {fields.length > 0 && (
                <Button
                    ref={addButtonRef}
                    size="small"
                    variant="outlined"
                    aria-haspopup="dialog"
                    sx={{ gap: 1, flex: 'none' }}
                    onClick={({ currentTarget }) => setOpen({ opener: currentTarget })}
                >
                    <S.SmallIcon aria-hidden>
                        <PlusIcon />
                    </S.SmallIcon>
                    {t('Add filter')}
                </Button>
            )}
            {isFiltered && (
                // Accent text is for dark surfaces only, so this action keeps the primary color.
                <Button size="small" variant="text" sx={{ flex: 'none' }} onClick={handleClear}>
                    <Typography variant="inherit" sx={{ color: 'neutral.primary' }}>
                        {t('Clear filters')}
                    </Typography>
                </Button>
            )}
            {open && (
                <FilterOverlay
                    anchor={open.opener}
                    title={openField?.label ?? t('Add filter')}
                    variant={openField ? 'form' : 'menu'}
                    onClose={() => closeAndFocus(open.opener)}
                >
                    {openField && Editor ? (
                        <Editor
                            key={openField.id}
                            field={openField}
                            current={applied.find(({ field }) => field === openField.id)}
                            maxValues={maxValues}
                            onApply={handleApply}
                        />
                    ) : (
                        <FieldMenu
                            fields={fields}
                            applied={applied}
                            onPick={(field) => setOpen({ opener: open.opener, field })}
                        />
                    )}
                </FilterOverlay>
            )}
        </Stack>
    );
};
