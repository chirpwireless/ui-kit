import { AppliedFilter, FilterField } from '../types';
type Props = {
    fields: FilterField[];
    applied: AppliedFilter[];
    onPick(field: string): void;
};
export declare const FieldMenu: ({ fields, applied, onPick }: Props) => import('react').JSX.Element;
export {};
