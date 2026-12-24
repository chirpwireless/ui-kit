import { ButtonBase, Typography } from '@mui/material';
import type { MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';

import { CloseIcon } from '../../../icons';
import { IconButton } from '../../IconButton';
import { Skeleton } from '../../Skeleton';

import type { PhraseText } from '../filterKinds';
import { PHRASE_HEIGHT, PHRASE_LOADING_HEIGHT, PHRASE_LOADING_WIDTH } from '../sizes';
import * as S from '../style';

type Props = {
    text: PhraseText;
    isUnavailable: boolean;
    onEdit(event: MouseEvent<HTMLButtonElement>): void;
    onRemove(): void;
};

export const FilterPhrase = ({ text: { lead, value }, isUnavailable, onEdit, onRemove }: Props) => {
    const { t } = useTranslation('uiKit', { keyPrefix: 'ListFilterBar' });
    const text = value === undefined ? lead : `${lead} ${value}`;

    return (
        <S.Phrase isUnavailable={isUnavailable}>
            <ButtonBase
                title={text}
                aria-haspopup="dialog"
                onClick={onEdit}
                sx={{ minWidth: 0, alignSelf: 'stretch', paddingInlineStart: 2, paddingInlineEnd: 1 }}
            >
                <Typography variant="caption" component="bdi" noWrap sx={{ color: 'neutral.primary' }}>
                    <Typography variant="inherit" component="span" sx={{ color: 'neutral.grey5' }}>
                        {lead}{' '}
                    </Typography>
                    {value === undefined ? (
                        <Skeleton
                            sx={{
                                display: 'inline-block',
                                verticalAlign: 'middle',
                                width: (theme) => theme.spacing(PHRASE_LOADING_WIDTH),
                                height: (theme) => theme.spacing(PHRASE_LOADING_HEIGHT),
                            }}
                        />
                    ) : (
                        <b>{value}</b>
                    )}
                </Typography>
            </ButtonBase>
            <IconButton
                aria-label={t('Remove filter {{text}}', { text })}
                onClick={onRemove}
                sx={{
                    color: 'neutral.grey5',
                    alignSelf: 'stretch',
                    flex: 'none',
                    width: (theme) => theme.spacing(PHRASE_HEIGHT),
                }}
            >
                <S.SmallIcon>
                    <CloseIcon />
                </S.SmallIcon>
            </IconButton>
        </S.Phrase>
    );
};
