import type { ReactNode } from 'react';

import { BaseModal, type BaseModalProps } from '../BaseModal';

export interface StatusModalProps extends Omit<
    BaseModalProps,
    'size' | 'customMaxWidth' | 'text' | 'activeStep' | 'steps' | 'onBack'
> {
    /** The text under the title */
    children?: ReactNode;
}

/** A status or a confirmation, 320 px. Without `onSecondaryAction` the only button is the main one. */
export const StatusModal = ({ children, ...props }: StatusModalProps) => (
    <BaseModal {...props} size="status" text={children} />
);
