import { SxProps, Theme } from '@mui/material';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { closeOnEscape } from '../../helpers/close-on-escape';
import { ModalButton, ModalWindow } from '../ModalWindow';
import { StatusIcon, type StatusIconType } from '../StatusIcon';

type Props = {
    isOpen: boolean;
    title: string;
    description?: string;
    /** Content between the title and `description` */
    nodeDescription?: ReactNode | ReactNode[];
    buttonText: string;
    sx?: SxProps<Theme>;
    /** The status icon over the title */
    status?: StatusIconType;
    /** Any other icon in its place */
    icon?: ReactNode;
    onApply(): void;
    /** Adds a Close button beside the main one */
    onClose?(): void;
    isLoading?: boolean;
};

export const ActionDialog: React.FC<Props> = ({
    isOpen,
    title,
    description,
    nodeDescription,
    buttonText,
    sx,
    status = 'accent',
    icon,
    onApply,
    onClose,
    isLoading,
}) => {
    const { t } = useTranslation('uiKit');

    return (
        <ModalWindow
            open={isOpen}
            onClose={closeOnEscape(isLoading ? undefined : onClose)}
            sx={sx}
            width="320px"
            title={title}
            text={
                nodeDescription || description ? (
                    <>
                        {nodeDescription}
                        {description}
                    </>
                ) : null
            }
            icon={icon ?? <StatusIcon type={status} />}
            actions={
                <>
                    {onClose ? (
                        <ModalButton variant="secondary" onClick={onClose}>
                            {t('Close')}
                        </ModalButton>
                    ) : null}
                    <ModalButton variant="primary" onClick={onApply} disabled={isLoading} isLoading={isLoading}>
                        {buttonText}
                    </ModalButton>
                </>
            }
        />
    );
};
