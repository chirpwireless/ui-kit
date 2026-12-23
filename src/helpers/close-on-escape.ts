import type { DialogProps } from '@mui/material';

// Clicking outside is ignored on purpose: a stray click must not lose what was typed.
export const closeOnEscape =
    (close?: () => void): DialogProps['onClose'] =>
    (_event, reason) => {
        if (reason === 'escapeKeyDown') close?.();
    };
