import {
    IconButton as MuiIconButton,
    Menu as MuiMenu,
    MenuItem as MuiMenuItem,
    Stack,
    styled,
    type SxProps,
    Typography,
} from '@mui/material';

import { CurrentTheme, SIDEBAR_WIDTH } from '../../styles/constants';
import '../../theme/augmentation';
import { chirpPalette } from '../../theme/palette';

// Localized labels (de/es/pt) are much longer than the sidebar, so the menu grows up to this cap
const MENU_MAX_WIDTH = 340;

/** Banners stand over the row only sometimes, and only then it keeps away from them. */
export const Root = styled('div')(({ theme }) => ({
    [theme.breakpoints.up('lg')]: {
        '* + &': {
            marginTop: 24,
        },
    },
}));

export const AvatarContainer = styled(Stack)(({ theme }) => ({
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 0,
    gap: 8,

    [theme.breakpoints.down('lg')]: {
        marginTop: 24,
    },
}));

/** A letter in a thin ring. */
export const avatarSx = (size: number): SxProps => ({
    typography: 'caption',
    width: size,
    height: size,
    flexShrink: 0,
    color: 'neutral.grey5',
    backgroundColor: 'transparent',
    border: '1px solid',
    borderColor: 'borders.secondary',
});

const oneLine = {
    maxWidth: '100%',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
} as const;

export const Name = styled(Typography)(({ theme }) => ({
    ...theme.typography.caption,
    ...oneLine,
    color: chirpPalette(theme).neutral.primary,
}));

export const Subtitle = styled(Typography)(({ theme }) => ({
    ...theme.typography.overline,
    ...oneLine,
    color: chirpPalette(theme).neutral.grey5,
}));

export const IconButton = styled(MuiIconButton)(({ theme }) => ({
    color: chirpPalette(theme).neutral.primary,
    flexShrink: 0,
    transition: 'all 0.25s',
    padding: 0,
    overflow: 'hidden',
    justifyContent: 'flex-start',
    borderRadius: 0,
    textAlign: 'left',
    whiteSpace: 'normal',
    wordBreak: 'break-all',

    '&:hover': {
        background: 'none',
    },

    // The organization stands after the name on narrow screens
    '&.person': {
        flexShrink: 1,
        minWidth: 0,
        maxWidth: 'calc(100% - 70px)',
    },

    '&.notifications': {
        whiteSpace: 'nowrap',
        padding: 0,
    },
}));

export const AlertsIcon = styled(Stack)({
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    height: 32,
    minWidth: 32,
});

export const Menu = styled(MuiMenu)(({ theme }) => ({
    padding: 0,

    '& .MuiDivider-root': {
        margin: '4px 0',
    },

    '& .MuiPaper-root': {
        width: 'max-content',
        maxWidth: MENU_MAX_WIDTH,
        minWidth: SIDEBAR_WIDTH,
        left: '0 !important',
        right: 'auto !important',
        marginTop: 8,

        [theme.breakpoints.down('md')]: {
            width: '100% !important',
            maxWidth: '100% !important',
            minWidth: '100% !important',
            left: '0 !important',
            right: '0 !important',
            position: 'fixed',
        },
    },
}));

interface MenuItemProps {
    /** The organization the person works in. */
    isCurrent?: boolean;
    /** An avatar makes the row taller, so its padding is smaller. */
    hasAvatar?: boolean;
}

export const MenuItem = styled(MuiMenuItem, {
    shouldForwardProp: (prop) => prop !== 'isCurrent' && prop !== 'hasAvatar',
})<MenuItemProps>(({ theme, isCurrent, hasAvatar }) => {
    const { neutral } = chirpPalette(theme);
    const active = {
        color: neutral.primary,
        backgroundColor: theme.palette.mode === CurrentTheme.Dark ? neutral.grey2 : neutral.grey1,
    };

    return {
        ...theme.typography.paragraphSecondary,
        gap: 0,
        padding: hasAvatar ? '4px 8px' : 8,
        color: neutral.grey5,
        maxWidth: '100%',
        whiteSpace: 'normal',
        overflowWrap: 'anywhere',

        // MUI drops the height of a row from `sm` up, so a plain `minHeight` does not hold
        [theme.breakpoints.up('xs')]: {
            minHeight: 36,
        },

        ...(isCurrent && active),
        '&:hover, &.Mui-focusVisible': active,
    };
});

/** The person at the top of the menu: closes it, so it has no fill under the pointer. */
export const MenuHeader = styled(MenuItem)({
    '&:hover:not(.Mui-focusVisible)': {
        backgroundColor: 'transparent',
    },
});

export const MenuLabel = styled('li')(({ theme }) => ({
    ...theme.typography.paragraphSecondary,
    padding: 8,
    color: chirpPalette(theme).neutral.grey5,
}));

export const ItemText = styled(Typography)({
    font: 'inherit',
    letterSpacing: 'inherit',
    color: 'inherit',
});

export const UserMenuWrap = styled(Stack)({
    cursor: 'pointer',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    width: '100%',
    minWidth: 0,
});
