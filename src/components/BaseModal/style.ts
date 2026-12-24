import { Box, IconButton, styled } from '@mui/material';

import { chirpPalette } from '../../theme/palette';

export const Steps = styled(Box)(() => ({
    position: 'relative',
}));

export const BackIconButton = styled(IconButton)(({ theme }) => ({
    position: 'absolute',
    top: '50%',
    left: '-10px',
    transform: 'translateY(-50%)',
    color: chirpPalette(theme).neutral.primary,

    '&:hover': {
        backgroundColor: 'transparent',
    },
}));
