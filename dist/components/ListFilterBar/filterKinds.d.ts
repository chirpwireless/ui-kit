import { TFunction } from 'i18next';
import { ReactNode } from 'react';
import { AppliedFilter, EditorProps, FilterField } from './types';
/** A missing value means its name is not known yet. */
export type PhraseText = {
    lead: string;
    value?: string;
};
type FilterKind<Field, Applied> = {
    Editor(props: EditorProps<Field, Applied>): ReactNode;
    isEmpty(filter: Applied): boolean;
    isUnavailable(filter: Applied): boolean;
    describe(filter: Applied, field: Field, t: TFunction<'uiKit', 'ListFilterBar'>): PhraseText;
};
type Kind = FilterField['kind'];
/** Every kind of filter has one entry here; the header itself does not know them. */
export declare const FILTER_KINDS: Record<Kind, FilterKind<FilterField, AppliedFilter>>;
export {};
