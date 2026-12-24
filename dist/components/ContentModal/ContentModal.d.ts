import { BaseModalProps, ModalSize } from '../BaseModal';
export interface ContentModalProps extends Omit<BaseModalProps, 'size' | 'customMaxWidth' | 'status' | 'icon'> {
    size?: Exclude<ModalSize, 'status'>;
}
/** A window with fields or a summary, 520 px; `list` is 400 px and `editor` 650 px. */
export declare const ContentModal: ({ size, ...props }: ContentModalProps) => import('react').JSX.Element;
