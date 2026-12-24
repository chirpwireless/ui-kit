import { SxProps, Theme } from '@mui/material';
type Props = {
    value: string;
    sx?: SxProps<Theme>;
    placeholder?: string;
    onChange(name: string): void;
    size?: 'small' | 'medium';
    autoFocus?: boolean;
    errorText?: string;
};
export declare const SearchInput: React.FC<Props>;
export {};
