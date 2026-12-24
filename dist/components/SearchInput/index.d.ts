import { SxProps, Theme } from '@mui/material';
import { Ref } from 'react';
type Props = {
    value: string;
    sx?: SxProps<Theme>;
    placeholder?: string;
    onChange(name: string): void;
    size?: 'small' | 'medium';
    autoFocus?: boolean;
    errorText?: string;
    inputRef?: Ref<HTMLInputElement>;
};
export declare const SearchInput: React.FC<Props>;
export {};
