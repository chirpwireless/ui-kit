import { ReactNode } from 'react';
import { BaseModalProps } from '../BaseModal';
export interface StatusModalProps extends Omit<BaseModalProps, 'size' | 'customMaxWidth' | 'text' | 'activeStep' | 'steps' | 'onBack'> {
    /** The text under the title */
    children?: ReactNode;
}
/** A status or a confirmation, 320 px. Without `onSecondaryAction` the only button is the main one. */
export declare const StatusModal: ({ children, ...props }: StatusModalProps) => import('react').JSX.Element;
