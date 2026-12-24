import { styled } from '@mui/material';

/** Text for screen readers only. */
export const Spoken = styled('span')({
    position: 'absolute',
    width: '1px',
    height: '1px',
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    whiteSpace: 'nowrap',
});
