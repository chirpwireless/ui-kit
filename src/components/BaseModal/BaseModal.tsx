import { Box, CircularProgress, Typography, useTheme } from '@mui/material';
import * as React from 'react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { closeOnEscape } from '../../helpers/close-on-escape';
import { BackIcon, CloseIcon } from '../../icons';
import { chirpPalette } from '../../theme/palette';
import { Button } from '../Button';
import { ConfirmationDialog } from '../ConfirmationDialog';
import { Stepper } from '../Stepper';

import * as S from './style';
import { BaseModalProps } from './types';

export const BaseModal: React.FC<BaseModalProps> = ({
    title,
    subtitle,
    primaryButtonText,
    secondaryButtonText,
    onPrimaryAction,
    onSecondaryAction,
    children,
    customMaxWidth = '650px',
    disabledPrimaryButton = false,
    isLoading,
    hasUnsavedInput = false,
    activeStep,
    steps,
    onClose,
    onBack,
    ...dialogProps
}) => {
    const { t } = useTranslation('uiKit');
    const theme = useTheme();
    const palette = chirpPalette(theme);
    const [isAskingToLeave, setIsAskingToLeave] = useState(false);

    const dismiss = onClose ?? onSecondaryAction;
    const requestDismiss = () => (hasUnsavedInput ? setIsAskingToLeave(true) : dismiss?.());

    const handleLeave = () => {
        setIsAskingToLeave(false);
        dismiss?.();
    };

    return (
        <S.StyledDialog
            customWidth={customMaxWidth}
            slotProps={{
                backdrop: {
                    sx: { backdropFilter: 'blur(8px)', background: `${palette.borders.primary}` },
                },
            }}
            {...dialogProps}
            onClose={closeOnEscape(dismiss && !isLoading ? requestDismiss : undefined)}
        >
            {onBack && steps?.length && activeStep !== steps[0] && (
                <S.BackIconButton onClick={onBack}>
                    <BackIcon />
                </S.BackIconButton>
            )}

            {onClose && (
                <S.CloseIconButton onClick={requestDismiss}>
                    <CloseIcon />
                </S.CloseIconButton>
            )}
            <S.Wrapper>
                <S.Title>
                    {activeStep && steps && <Stepper activeStep={activeStep} steps={steps} sx={{ marginBottom: 2 }} />}
                    <Typography variant="subtitle1" color="neutral.primary">
                        {title}
                    </Typography>
                    {subtitle && (
                        <Typography variant="caption" color="neutral.grey4">
                            {subtitle}
                        </Typography>
                    )}
                </S.Title>

                {children}

                <S.Action>
                    {onSecondaryAction && (
                        <Button size="medium" variant="secondary" onClick={onSecondaryAction}>
                            {secondaryButtonText || t('Cancel')}
                        </Button>
                    )}
                    <Button
                        size="medium"
                        variant="primary"
                        fullWidth
                        onClick={onPrimaryAction}
                        disabled={disabledPrimaryButton || isLoading}
                    >
                        <Box sx={{ width: '12px', marginLeft: '-12px', marginRight: '6px' }}>
                            {isLoading && (
                                <CircularProgress
                                    size={12}
                                    sx={{
                                        color: 'neutral.white',
                                    }}
                                />
                            )}
                        </Box>

                        {primaryButtonText || t('Confirm')}
                    </Button>
                </S.Action>
            </S.Wrapper>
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
        </S.StyledDialog>
    );
};
