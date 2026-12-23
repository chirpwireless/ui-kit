import { IconButton, styled } from '@mui/material';

import { chirpPalette } from '../../theme/palette';

export const BackIconButton = styled(IconButton)(({ theme }) => ({
    position: 'absolute',
    top: '12px',
    left: '12px',
    color: chirpPalette(theme).neutral.primary,

    '&:hover': {
        backgroundColor: 'transparent',
    },
}));
