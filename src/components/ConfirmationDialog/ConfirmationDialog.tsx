import { Box, SxProps, Theme } from '@mui/material';
import { PropsWithChildren, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { ModalButton, ModalWindow } from '../ModalWindow';
import { StatusIcon, type StatusIconType } from '../StatusIcon';

type Props = {
    isOpen: boolean;
    title?: string;
    subTitle?: string;
    /** The status icon over the title */
    status?: StatusIconType;
    /** Any other glyph in the same circle; `status` wins */
    icon?: ReactNode;
    disabled?: boolean;
    confirmButtonText?: string;
    cancelButtonText?: string;
    onConfirm(): void;
    onCancel(): void;
    isLoading?: boolean;
    /** The action destroys something: the confirm button gets the alert fill, the cancel button is tertiary */
    isDestructive?: boolean;
    hideCancelButton?: boolean;
    sx?: SxProps<Theme>;
} & PropsWithChildren;

/** Asks before an action, 320 px: `StatusModal` with the props the product already uses. */
export const ConfirmationDialog: React.FC<Props> = ({
    isOpen,
    title,
    subTitle,
    status,
    icon,
    disabled = false,
    confirmButtonText,
    cancelButtonText,
    children,
    onConfirm,
    onCancel,
    isLoading,
    isDestructive = false,
    hideCancelButton,
    sx,
}) => {
    const { t } = useTranslation('uiKit');
    const iconType = isDestructive ? 'delete' : 'accent';

    return (
        <ModalWindow
            open={isOpen}
            sx={sx}
            width="320px"
            title={title}
            text={subTitle}
            icon={status || icon ? <StatusIcon type={status ?? iconType}>{status ? null : icon}</StatusIcon> : null}
            actions={
                <>
                    {hideCancelButton ? null : (
                        <ModalButton
                            variant={isDestructive ? 'tertiary' : 'secondary'}
                            disabled={disabled}
                            onClick={onCancel}
                        >
                            {cancelButtonText || t('Cancel')}
                        </ModalButton>
                    )}
                    <ModalButton
                        className={hideCancelButton ? 'confirmation-button' : undefined}
                        variant={isDestructive ? 'dangerFilled' : 'primary'}
                        disabled={disabled || isLoading}
                        isLoading={isLoading}
                        onClick={onConfirm}
                    >
                        {confirmButtonText || t('Confirm')}
                    </ModalButton>
                </>
            }
        >
            {children ? <Box sx={{ textAlign: 'center', overflowWrap: 'anywhere' }}>{children}</Box> : null}
        </ModalWindow>
    );
};
