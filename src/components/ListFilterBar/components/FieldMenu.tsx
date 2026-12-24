import { MenuList, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

import * as S from '../style';
import type { AppliedFilter, FilterField } from '../types';

type Props = {
    fields: FilterField[];
    applied: AppliedFilter[];
    onPick(field: string): void;
};

export const FieldMenu = ({ fields, applied, onPick }: Props) => {
    const { t } = useTranslation('uiKit', { keyPrefix: 'ListFilterBar' });
    const used = new Set(applied.map(({ field }) => field));

    return (
        <MenuList aria-label={t('Add filter')} autoFocusItem disablePadding>
            {fields.map(({ id, label }) => (
                <S.FieldMenuItem key={id} onClick={() => onPick(id)}>
                    <Typography variant="body1" sx={{ color: 'neutral.primary' }}>
                        {label}
                    </Typography>
                    {used.has(id) && (
                        <Typography variant="caption" sx={{ color: 'neutral.grey5' }}>
                            {t('Applied')}
                        </Typography>
                    )}
                </S.FieldMenuItem>
            ))}
        </MenuList>
    );
};
