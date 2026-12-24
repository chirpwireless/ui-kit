import * as S from './style';

export type FilterItemProps = {
    size?: 'small' | 'big';
    variant?: 'primary' | 'secondary';
    label: string;
    checked?: boolean;
    endAdornmentText?: string;
    'aria-describedby'?: string;
    onChange: () => void;
};

export const FilterItem: React.FC<FilterItemProps> = ({
    label,
    checked,
    size = 'small',
    variant = 'primary',
    endAdornmentText,
    'aria-describedby': describedBy,
    onChange,
}) => {
    return (
        <S.Label>
            <S.HiddenInput type="checkbox" onChange={onChange} checked={checked} aria-describedby={describedBy} />
            <S.Checkmark
                component="span"
                checked={checked}
                hasAdornment={Boolean(endAdornmentText)}
                size={size}
                variant={variant}
            >
                {label}
                {endAdornmentText && <S.Adornment checked={checked}>{endAdornmentText}</S.Adornment>}
            </S.Checkmark>
        </S.Label>
    );
};
