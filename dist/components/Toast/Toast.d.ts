import { FC, ReactNode } from 'react';
export type ToastStatus = 'error' | 'warning' | 'success';
type Props = {
    id: string;
    status: ToastStatus;
    message: ReactNode;
    /** One button under the text. The toast closes after it. */
    action?: {
        label: string;
        onClick: () => void;
    };
};
export declare const Toast: FC<Props>;
export {};
