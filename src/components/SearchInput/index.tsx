import { InputAdornment, SxProps, type Theme, useTheme } from '@mui/material';
import type { Ref } from 'react';
import { useTranslation } from 'react-i18next';

import { SearchIcon } from '../../icons';
import { chirpPalette } from '../../theme/palette';

import * as S from './style';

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

export const SearchInput: React.FC<Props> = ({
    value,
    sx,
    placeholder,
    onChange,
    size = 'medium',
    autoFocus,
    errorText,
    inputRef,
}) => {
    const theme = useTheme();
    const palette = chirpPalette(theme);
    const { t } = useTranslation('uiKit', { keyPrefix: 'SearchInput' });

    return (
        <S.Search
            type="text"
            inputRef={inputRef}
            sx={sx}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder || t('Search by name')}
            variant="outlined"
            size={size}
            autoFocus={autoFocus}
            error={Boolean(errorText)}
            helperText={errorText}
            slotProps={{
                input: {
                    startAdornment: (
                        <InputAdornment
                            position="start"
                            sx={{ color: value ? palette.primaryColors.accent : theme.palette.text.disabled }}
                        >
                            <SearchIcon width="16px" height="16px" />
                        </InputAdornment>
                    ),
                },
            }}
        />
    );
};
