import {
    alpha,
    Box,
    Drawer,
    drawerClasses,
    List as MuiList,
    ListItem as MuiListItem,
    Stack,
    styled,
    Typography,
    type CSSObject,
    type Theme,
} from '@mui/material';
import type { ElementType } from 'react';

import { CLOSED_SIDEBAR_WIDTH, CurrentTheme, SIDEBAR_COLLAPSED_WIDTH, SIDEBAR_WIDTH } from '../../styles/constants';
import '../../theme/augmentation';
import { chirpPalette } from '../../theme/palette';

const HEAD_HEIGHT = 32;

interface DrawerProps {
    isOpen?: boolean;
    isCollapsed?: boolean;
}

const openedMixin = (theme: Theme, isCollapsed?: boolean): CSSObject => ({
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
    }),
    background:
        theme.palette.mode === CurrentTheme.Dark
            ? chirpPalette(theme).neutral.black
            : chirpPalette(theme).neutral.white,
    borderRight: `1px solid ${theme.palette.borders.primary}`,
    border: 'none',
    overflow: 'visible',
    marginTop: 0,
    zIndex: 1000,
    position: 'fixed',
    width: isCollapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH,

    [theme.breakpoints.between('md', 'lg')]: {
        width: '100%',
        height: '100%',
    },
    [theme.breakpoints.down('md')]: {
        width: '100%',
        height: '100%',
    },
});

const closedMixin = (theme: Theme): CSSObject => ({
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    overflow: 'hidden',
    width: 0,
    background:
        theme.palette.mode === CurrentTheme.Dark
            ? chirpPalette(theme).neutral.black
            : chirpPalette(theme).neutral.white,
    zIndex: 2000,

    [theme.breakpoints.up('lg')]: {
        overflow: 'visible',
        position: 'fixed',
        width: CLOSED_SIDEBAR_WIDTH,
        zIndex: 100,
    },
});

export const SidebarDrawer = styled(Drawer, {
    shouldForwardProp: (prop) => prop !== 'isCollapsed',
})<DrawerProps>(({ theme, open, isCollapsed }) => ({
    display: 'flex',
    flexDirection: 'column',
    width: isCollapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    position: 'absolute',
    boxSizing: 'border-box',

    [`.${drawerClasses.paper}`]: {
        padding: 0,
    },

    [theme.breakpoints.up('lg')]: {
        [`.${drawerClasses.paper}`]: {
            padding: '16px 0',
        },
    },

    ...(open && {
        ...openedMixin(theme, isCollapsed),
        [`& .${drawerClasses.paper}`]: {
            ...openedMixin(theme, isCollapsed),
        },
    }),

    ...(!open && {
        ...closedMixin(theme),
        [`& .${drawerClasses.paper}`]: {
            ...closedMixin(theme),
        },
    }),
}));

export const AppLogo = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden',
    padding: 0,
    height: HEAD_HEIGHT,
});

export const LogoWrap = styled('div')({
    display: 'inline-flex',
    minWidth: 145,
    overflow: 'hidden',
    position: 'relative',
    textDecoration: 'none',
    padding: '0 12px',
});

export const LogoCollapsedWrap = styled(Stack)(({ theme }) => ({
    height: HEAD_HEIGHT,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    color: chirpPalette(theme).neutral.primary,
}));

export const SideBarToggledWrap = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isCollapsed',
})<{ isCollapsed?: boolean }>(({ theme, isCollapsed }) => ({
    display: 'flex',
    alignItems: 'center',
    height: HEAD_HEIGHT,
    padding: isCollapsed ? 0 : '0 8px',
    color: chirpPalette(theme).neutral.grey5,
}));

export const SidebarItemBox = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isActive',
})<{ isActive?: boolean }>(({ isActive, theme }) => {
    const { neutral, primaryColors } = chirpPalette(theme);

    return {
        color: isActive ? primaryColors.accent : neutral.grey5,
        // Partner themes recolour `accentLight`, not the paler `accentLight2`, so the wash is taken from the accent
        background: isActive ? alpha(primaryColors.accent, 0.05) : 'transparent',
        width: '100%',
        padding: 0,
        cursor: 'pointer',
        overflow: 'hidden',
        borderRadius: 8,

        ...(!isActive && {
            '&:hover': {
                color: neutral.primary,
                background: theme.palette.mode === CurrentTheme.Dark ? neutral.grey2 : neutral.grey1,
            },
        }),

        // The row owns its size, whatever link the application passes in
        '&& > *': {
            boxSizing: 'border-box',
            minHeight: 36,
            padding: 8,
            borderRadius: 8,
        },
        '&& > a:focus-visible': {
            outline: `2px solid ${primaryColors.accentHover}`,
            outlineOffset: '-2px',
        },
    };
});

export const List = styled(MuiList)(({ theme }) => ({
    display: 'flex',
    flexFlow: 'column nowrap',
    alignItems: 'center',
    flex: 1,
    gap: '16px',
    padding: 0,
    overflowX: 'hidden',
    overflowY: 'auto',

    [theme.breakpoints.up('lg')]: {
        padding: '0 4px',
    },
}));

export const ListItem = styled(MuiListItem)({
    padding: 0,
});

export const ListChildItem = styled(MuiListItem, {
    shouldForwardProp: (prop) => prop !== 'noPadding',
})<{ noPadding?: boolean }>(({ noPadding }) => ({
    padding: 0,

    '&& > *': {
        paddingInlineStart: noPadding ? 0 : 8,
    },
}));

interface LinkBoxProps {
    isSidebarCollapsed?: boolean;
    disabled?: boolean;
    // LinkBox is rendered as an <a> via `component`. styled(Box) drops Box's polymorphic `component`
    // prop and anchor attributes from its type, so declare the ones we pass through here.
    component?: ElementType;
    href?: string;
    target?: string;
    rel?: string;
}

export const LinkBox = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isSidebarCollapsed' && prop !== 'disabled',
})<LinkBoxProps>(({ disabled, isSidebarCollapsed }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: isSidebarCollapsed ? 'center' : 'space-between',
    flexGrow: 1,
    color: 'currentColor',
    textDecoration: 'none',
    opacity: disabled ? 0.7 : 1,
    cursor: disabled ? 'not-allowed' : 'pointer',
    pointerEvents: disabled ? 'none' : 'auto',
}));

export const MenuParentItem = styled(Stack)({
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexGrow: 1,
    color: 'currentcolor',
    cursor: 'pointer',
});

export const DropdownIconWrapper = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isOpen',
})<{ isOpen?: boolean }>(({ isOpen }) => ({
    display: 'flex',
    flexShrink: 0,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
    transition: 'transform 0.2s ease',
}));

export const LinkText = styled(Typography)(({ theme }) => ({
    ...theme.typography.paragraphSecondary,
    marginInlineStart: 8,
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
}));

export const Footer = styled('footer', {
    shouldForwardProp: (prop) => prop !== 'isCollapsed',
})<{ isCollapsed?: boolean }>(({ theme, isCollapsed }) => ({
    backgroundColor:
        theme.palette.mode === CurrentTheme.Dark
            ? chirpPalette(theme).neutral.black
            : chirpPalette(theme).neutral.white,
    marginTop: 'auto',
    overflow: 'hidden',
    color: chirpPalette(theme).neutral.primary,
    textAlign: 'center',

    [theme.breakpoints.up('lg')]: {
        flexShrink: 0,
        marginTop: 16,
        padding: isCollapsed ? '16px 0 0' : '16px 12px 0',
        borderTop: `1px solid ${theme.palette.borders.primary}`,
    },
    [theme.breakpoints.down('lg')]: {
        padding: '8px 16px',
    },
}));
