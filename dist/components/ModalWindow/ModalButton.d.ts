import { ButtonProps } from '../Button';
type Props = Omit<ButtonProps, 'size' | 'fullWidth'> & {
    isLoading?: boolean;
};
export declare const ModalButton: ({ children, isLoading, ...props }: Props) => import('react').JSX.Element;
export {};
