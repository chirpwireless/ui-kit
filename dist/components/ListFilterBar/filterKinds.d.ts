import { TFunction } from 'i18next';
import { FC } from 'react';
import { EditorProps } from './components/OptionsEditor';
import { AppliedFilter, FilterField } from './types';
/** A missing value means its name is not known yet. */
export type PhraseText = {
    lead: string;
    value?: string;
};
type FilterKind<Field, Applied> = {
    Editor: FC<EditorProps<Field, Applied>>;
    isEmpty(filter: Applied): boolean;
    isUnavailable(filter: Applied): boolean;
    describe(filter: Applied, field: Field, t: TFunction<'uiKit', 'ListFilterBar'>): PhraseText;
};
/** Every kind of filter has one entry here; the header itself does not know them. */
export declare const FILTER_KINDS: {
    [Kind in FilterField['kind']]: FilterKind<FilterField, AppliedFilter>;
};
export {};
