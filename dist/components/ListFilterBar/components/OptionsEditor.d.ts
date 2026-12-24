import { AppliedMultiFilter, MultiFilterField } from '../types';
export type EditorProps<Field, Applied> = {
    field: Field;
    current?: Applied;
    maxValues: number;
    onApply(filter: Applied): void;
};
export declare const OptionsEditor: ({ field, current, maxValues, onApply, }: EditorProps<MultiFilterField, AppliedMultiFilter>) => import('react').JSX.Element;
