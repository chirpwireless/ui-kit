export type FilterOption = {
    value: string;
    label: string;
};

export type MultiFilterField = {
    kind: 'multi';
    id: string;
    label: string;
    /** Absent until the page knows the values. */
    options?: FilterOption[];
    searchPlaceholder?: string;
};

export type AppliedMultiFilter = {
    kind: 'multi';
    field: string;
    values: string[];
    /** Those of `values` that no longer exist or are hidden from this person; only the page can tell. */
    unavailable?: string[];
};

export type FilterField = MultiFilterField;

export type AppliedFilter = AppliedMultiFilter;

export type EditorProps<Field, Applied> = {
    field: Field;
    current?: Applied;
    maxValues: number;
    onApply(filter: Applied): void;
};

export type QuickChip = {
    id: string;
    label: string;
    /** Absent when the number is unknown: a zero would read as "all fine". */
    count?: number;
    hint?: string;
};

export type ListFilterBarProps = {
    search: string;
    searchPlaceholder?: string;
    /** In characters, as the server counts them. A longer text is not cut: the field says it is not applied. */
    searchMaxLength: number;
    chips?: QuickChip[];
    activeChips?: string[];
    fields: FilterField[];
    /** Every one of them needs its field in `fields`, where its name and its editor come from. */
    applied: AppliedFilter[];
    /** How many values one field takes. */
    maxValues: number;
    onSearchChange(value: string): void;
    onChipToggle?(id: string): void;
    onAppliedChange(next: AppliedFilter[]): void;
    /** Clears the search, the chips and every filter at once. */
    onClear(): void;
};
