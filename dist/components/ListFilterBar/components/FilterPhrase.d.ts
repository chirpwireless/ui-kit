import { MouseEvent } from 'react';
import { PhraseText } from '../filterKinds';
type Props = {
    text: PhraseText;
    isUnavailable: boolean;
    onEdit(event: MouseEvent<HTMLButtonElement>): void;
    onRemove(): void;
};
export declare const FilterPhrase: ({ text: { lead, value }, isUnavailable, onEdit, onRemove }: Props) => import('react').JSX.Element;
export {};
