import { FC, ReactNode, SVGProps } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';

import { CheckCircleOutlinedIcon, CloseIcon, WarningTriangleIcon } from '../../icons';

import * as S from './style';

export type ToastStatus = 'error' | 'warning' | 'success';

type Props = {
    id: string;
    status: ToastStatus;
    message: ReactNode;
    /** One button under the text. The toast closes after it. */
    action?: { label: string; onClick: () => void };
};

const toastStatusToIconMap: Record<ToastStatus, FC<SVGProps<SVGSVGElement>>> = {
    error: WarningTriangleIcon,
    warning: WarningTriangleIcon,
    success: CheckCircleOutlinedIcon,
};

export const Toast: FC<Props> = ({ id, status, message, action }) => {
    const { t } = useTranslation('uiKit');

    const Icon = toastStatusToIconMap[status];

    const handleCloseClick = () => toast.dismiss(id);

    const handleActionClick = () => {
        action?.onClick();
        toast.dismiss(id);
    };

    return (
        <S.Root status={status}>
            <S.IconWrap>
                <Icon width={32} height={32} aria-hidden />
            </S.IconWrap>
            <S.Content>
                <S.Title variant="subtitle1">{t(status)}</S.Title>
                <S.Text variant="body1" component="div">
                    {message}
                </S.Text>
                {action ? (
                    <S.ActionButton size="small" variant="tertiary" onClick={handleActionClick}>
                        {action.label}
                    </S.ActionButton>
                ) : null}
            </S.Content>
            <S.CloseButton onClick={handleCloseClick} aria-label={t('Close')} disableRipple>
                <CloseIcon aria-hidden />
            </S.CloseButton>
        </S.Root>
    );
};
