import * as React from 'react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { closeOnEscape } from '../../helpers/close-on-escape';
import { BackIcon } from '../../icons';
import { ConfirmationDialog } from '../ConfirmationDialog';
import { ModalButton, ModalWindow } from '../ModalWindow';
import { StatusIcon } from '../StatusIcon';
import { Stepper } from '../Stepper';

import * as S from './style';
import { BaseModalProps, type ModalSize } from './types';

const WIDTH: Record<ModalSize, string> = {
    status: '320px',
    list: '400px',
    content: '520px',
    editor: '650px',
};

export const BaseModal: React.FC<BaseModalProps> = ({
    title,
    size = 'editor',
    status,
    icon,
    primaryButtonText,
    secondaryButtonText,
    onPrimaryAction,
    onSecondaryAction,
    children,
    customMaxWidth = WIDTH[size],
    disabledPrimaryButton = false,
    isLoading,
    isDestructive = false,
    hasUnsavedInput = false,
    activeStep,
    steps,
    onClose,
    onBack,
    ...windowProps
}) => {
    const { t } = useTranslation('uiKit');
    const isClosedByPrimary = onClose === onPrimaryAction && !disabledPrimaryButton && !isLoading;
    const [isAskingToLeave, setIsAskingToLeave] = useState(false);

    const dismiss = onClose ?? onSecondaryAction;
    const requestDismiss = () => (hasUnsavedInput ? setIsAskingToLeave(true) : dismiss?.());
    const onCancel = onSecondaryAction ?? (onClose && !isClosedByPrimary ? requestDismiss : undefined);

    const handleLeave = () => {
        setIsAskingToLeave(false);
        dismiss?.();
    };

    return (
        <ModalWindow
            {...windowProps}
            onClose={closeOnEscape(dismiss && !isLoading ? requestDismiss : undefined)}
            title={title}
            width={customMaxWidth}
            icon={status ? <StatusIcon type={status} /> : icon}
            header={
                activeStep && steps ? (
                    <S.Steps>
                        {onBack && activeStep !== steps[0] ? (
                            <S.BackIconButton onClick={onBack} aria-label={t('Back')}>
                                <BackIcon />
                            </S.BackIconButton>
                        ) : null}
                        <Stepper activeStep={activeStep} steps={steps} sx={{ height: '20px', marginBottom: 0 }} />
                    </S.Steps>
                ) : null
            }
            actions={
                <>
                    {onCancel ? (
                        <ModalButton variant={isDestructive ? 'tertiary' : 'secondary'} onClick={onCancel}>
                            {secondaryButtonText || t('Cancel')}
                        </ModalButton>
                    ) : null}
                    <ModalButton
                        variant={isDestructive ? 'dangerFilled' : 'primary'}
                        onClick={onPrimaryAction}
                        disabled={disabledPrimaryButton || isLoading}
                        isLoading={isLoading}
                    >
                        {primaryButtonText || t('Confirm')}
                    </ModalButton>
                </>
            }
        >
            {children}
            {isAskingToLeave ? (
                <ConfirmationDialog
                    isOpen
                    title={t('Leave without saving changes?')}
                    subTitle={t('What you entered here will be lost.')}
                    confirmButtonText={t('Leave')}
                    cancelButtonText={t('Back')}
                    onConfirm={handleLeave}
                    onCancel={() => setIsAskingToLeave(false)}
                />
            ) : null}
        </ModalWindow>
    );
};
