import type { TFunction } from 'i18next';
import type { ReactNode } from 'react';

import { OptionsEditor } from './components/OptionsEditor';
import type { AppliedFilter, AppliedMultiFilter, EditorProps, FilterField, MultiFilterField } from './types';

/** A missing value means its name is not known yet. */
export type PhraseText = { lead: string; value?: string };

type FilterKind<Field, Applied> = {
    Editor(props: EditorProps<Field, Applied>): ReactNode;
    isEmpty(filter: Applied): boolean;
    isUnavailable(filter: Applied): boolean;
    describe(filter: Applied, field: Field, t: TFunction<'uiKit', 'ListFilterBar'>): PhraseText;
};

const NAMED_VALUES = 2;

const listNames = (names: string[]) => {
    const named = names.slice(0, NAMED_VALUES).join(', ');
    const rest = names.length - NAMED_VALUES;

    return rest > 0 ? `${named} +${rest}` : named;
};

const multi: FilterKind<MultiFilterField, AppliedMultiFilter> = {
    Editor: OptionsEditor,
    isEmpty: ({ values }) => values.length === 0,
    isUnavailable: ({ values, unavailable = [] }) => values.length > 0 && values.every((v) => unavailable.includes(v)),
    describe: (filter, { label, options }, t) => {
        const { values, unavailable = [] } = filter;
        const lead = t('{{label}} is', { label });

        if (multi.isUnavailable(filter)) return { lead, value: t('not available') };

        if (!options) return { lead };

        const labelOf = new Map(options.map((option) => [option.value, option.label]));
        const names = values
            .filter((value) => !unavailable.includes(value))
            .map((value) => labelOf.get(value) ?? value);
        const gone = values.length - names.length;

        return {
            lead,
            value:
                gone > 0 ? `${listNames(names)}, ${t('{{count}} not available', { count: gone })}` : listNames(names),
        };
    },
};

type Kind = FilterField['kind'];

/** Every kind of filter has one entry here; the header itself does not know them. */
export const FILTER_KINDS: Record<Kind, FilterKind<FilterField, AppliedFilter>> = { multi } satisfies {
    [K in Kind]: FilterKind<Extract<FilterField, { kind: K }>, Extract<AppliedFilter, { kind: K }>>;
};
