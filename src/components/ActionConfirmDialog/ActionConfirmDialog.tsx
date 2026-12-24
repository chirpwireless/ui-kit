import { Box, dialogClasses, SxProps, Theme } from '@mui/material';
import type { SystemStyleObject } from '@mui/system';
import { FC, PropsWithChildren, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { closeOnEscape } from '../../helpers/close-on-escape';
import { type ButtonDirection, ModalButton, ModalWindow } from '../ModalWindow';

interface Props extends PropsWithChildren {
    isOpen: boolean;
    subTitle: string;
    onCancel(): void;
    onConfirm(): void;
    /** Closes the window: by Escape, and by a Close button when there is no `cancelButtonText` */
    onClose?(): void;
    icon?: ReactNode;
    title: string | ReactNode;
    confirmButtonText?: string;
    cancelButtonText?: string;
    buttonDirection?: ButtonDirection;
    cancelButtonVariant?: 'primary' | 'secondary';
    confirmButtonVariant?: 'primary' | 'secondary';
    isLoading?: boolean;
    /** Alert fill on the confirm button and a tertiary cancel; overrides the button variants */
    isDestructive?: boolean;
    sx?: SxProps;
    'data-automationid'?: string;
    confirmAutomationId?: string;
    cancelAutomationId?: string;
}

export const ActionConfirmDialog: FC<Props> = ({
    isOpen,
    title,
    subTitle,
    icon,
    confirmButtonText,
    cancelButtonText,
    onCancel,
    onConfirm,
    onClose,
    buttonDirection = 'row',
    cancelButtonVariant = 'secondary',
    confirmButtonVariant = 'primary',
    isLoading,
    isDestructive = false,
    sx,
    children,
    'data-automationid': automationId,
    confirmAutomationId,
    cancelAutomationId,
}) => {
    const { t } = useTranslation('uiKit');
    const dismissText = cancelButtonText || (onClose ? t('Close') : undefined);
    const dismissVariant = confirmButtonText ? cancelButtonVariant : 'primary';
    // Without a visible way to cancel the window demands its one answer, so Escape does nothing.
    const dismiss = onClose ?? (cancelButtonText ? onCancel : undefined);

    return (
        <ModalWindow
            open={isOpen}
            onClose={closeOnEscape(isLoading ? undefined : dismiss)}
            {...(automationId ? { 'data-automationid': automationId } : {})}
            sx={sx ? { [`& .${dialogClasses.paper}`]: sx as SystemStyleObject<Theme> } : undefined}
            width="320px"
            title={title}
            text={subTitle}
            icon={icon}
            buttonDirection={buttonDirection}
            actions={
                <>
                    {dismissText ? (
                        <ModalButton
                            variant={isDestructive ? 'tertiary' : dismissVariant}
                            onClick={cancelButtonText ? onCancel : onClose}
                            data-automationid={cancelAutomationId}
                        >
                            {dismissText}
                        </ModalButton>
                    ) : null}
                    {confirmButtonText ? (
                        <ModalButton
                            variant={isDestructive ? 'dangerFilled' : confirmButtonVariant}
                            onClick={onConfirm}
                            disabled={isLoading}
                            isLoading={isLoading}
                            data-automationid={confirmAutomationId}
                        >
                            {confirmButtonText}
                        </ModalButton>
                    ) : null}
                </>
            }
        >
            {children ? <Box sx={{ textAlign: 'center', overflowWrap: 'anywhere' }}>{children}</Box> : null}
        </ModalWindow>
    );
};
