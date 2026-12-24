import { useMemo, useState } from 'react';
import type { MouseEvent } from 'react';

import { Avatar as MuiAvatar, Box, ClickAwayListener, Divider, Stack, Typography } from '@mui/material';

import { Checkmark, DropdownIcon, LogoutIcon } from '../../icons';
import { Avatar } from '../../ui/Avatar';
import * as S from './styles';
import type { UserMenuProps } from './types';

// Organization names are ellipsised, so they must not stretch the menu — its width is set by the item labels
const ORGANIZATION_NAME_MAX_WIDTH = 165;

export const UserMenu = ({
    user,
    isMobile,
    isCollapsed,
    avatarLoader,
    menuItems = [],
    organizations,
    currentOrganizationId,
    onSelectOrganization,
    organizationsLabel = 'My organizations',
    notificationsSlot,
    bannerSlot,
    onLogout,
    logoutLabel = 'Log out',
}: UserMenuProps) => {
    const [anchor, setAnchor] = useState<HTMLElement | null>(null);

    const visibleMenuItems = useMemo(() => menuItems.filter((item) => !item.hidden), [menuItems]);
    const open = Boolean(anchor);

    const handleMenuClick = (event: MouseEvent<HTMLElement>) => {
        event.preventDefault();
        setAnchor(anchor ? null : event.currentTarget);
    };

    const handleClose = () => setAnchor(null);

    const handleClickAway = (event: globalThis.MouseEvent | globalThis.TouchEvent) => {
        const target = event.target as HTMLElement | null;

        if (target?.localName === 'body') return;

        setAnchor(null);
    };

    const handleSelectOrganization = (id: string) => {
        onSelectOrganization?.(id);
        setAnchor(null);
    };

    const handleMenuItemClick = (onClick: () => void) => {
        setAnchor(null);
        onClick();
    };

    const handleLogout = () => {
        setAnchor(null);
        onLogout();
    };

    return (
        <>
            {bannerSlot}
            <ClickAwayListener onClickAway={handleClickAway}>
                <Box>
                    {!isMobile ? (
                        <S.AvatarContainer>
                            {isCollapsed ? (
                                <Stack
                                    direction="row"
                                    sx={{
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        width: '100%',
                                    }}
                                >
                                    <Avatar
                                        avatar={user.avatar}
                                        userName={user.name}
                                        loader={avatarLoader}
                                        sx={S.avatarSx(32)}
                                    />
                                </Stack>
                            ) : (
                                <>
                                    <S.UserMenuWrap onClick={handleMenuClick}>
                                        <S.IconButton>
                                            <Avatar
                                                avatar={user.avatar}
                                                userName={user.name}
                                                loader={avatarLoader}
                                                sx={S.avatarSx(32)}
                                            />
                                        </S.IconButton>
                                        <Stack
                                            direction="column"
                                            sx={{
                                                alignItems: 'flex-start',
                                                justifyContent: 'center',
                                                gap: '4px',
                                                width: '44px',
                                                flexGrow: 1,
                                                overflow: 'hidden',
                                            }}
                                        >
                                            <S.Name>{user.name}</S.Name>
                                            {user.subtitle ? <S.Subtitle>{user.subtitle}</S.Subtitle> : null}
                                        </Stack>
                                    </S.UserMenuWrap>

                                    {notificationsSlot ? (
                                        <S.IconButton className="notifications">
                                            <S.AlertsIcon>{notificationsSlot}</S.AlertsIcon>
                                        </S.IconButton>
                                    ) : null}
                                </>
                            )}
                        </S.AvatarContainer>
                    ) : (
                        <S.AvatarContainer>
                            <S.IconButton onClick={handleMenuClick}>
                                <Stack
                                    direction="row"
                                    sx={{
                                        gap: '8px',
                                        alignItems: 'center',
                                        cursor: 'pointer',
                                    }}
                                >
                                    <Avatar
                                        avatar={user.avatar}
                                        userName={user.name}
                                        loader={avatarLoader}
                                        sx={S.avatarSx(40)}
                                    />
                                    <Typography
                                        sx={{
                                            fontSize: '16px',
                                            lineHeight: '16px',
                                        }}
                                    >
                                        {user.name}
                                    </Typography>
                                </Stack>
                            </S.IconButton>
                            {user.subtitle ? <S.Subtitle>{user.subtitle}</S.Subtitle> : null}
                        </S.AvatarContainer>
                    )}

                    {open ? (
                        <S.Menu
                            anchorEl={anchor}
                            open
                            onClose={handleClose}
                            anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                            transformOrigin={{ vertical: 'top', horizontal: 'left' }}
                        >
                            <S.MenuHeader hasAvatar>
                                <Stack
                                    direction="row"
                                    sx={{
                                        width: '100%',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                    }}
                                >
                                    {/* The email widens the menu up to its max width, so the header takes the whole row */}
                                    <S.IconButton
                                        onClick={handleMenuClick}
                                        sx={{ maxWidth: 'none', flex: 1, minWidth: 0 }}
                                    >
                                        <Stack
                                            direction="row"
                                            sx={{
                                                gap: '8px',
                                                alignItems: 'center',
                                                cursor: 'pointer',
                                                minWidth: 0,
                                            }}
                                        >
                                            <Avatar
                                                sx={S.avatarSx(40)}
                                                avatar={user.avatar}
                                                userName={user.name}
                                                loader={avatarLoader}
                                            />
                                            <Stack direction="column" sx={{ minWidth: 0, gap: '4px' }}>
                                                <S.Name>{user.name}</S.Name>
                                                {user.email ? (
                                                    <S.Subtitle title={user.email}>{user.email}</S.Subtitle>
                                                ) : null}
                                            </Stack>
                                        </Stack>
                                    </S.IconButton>
                                    <Stack
                                        onClick={handleClose}
                                        sx={{
                                            width: 20,
                                            height: 20,
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                        }}
                                    >
                                        <DropdownIcon />
                                    </Stack>
                                </Stack>
                            </S.MenuHeader>

                            {visibleMenuItems.map((item) => (
                                <S.MenuItem key={item.id} onClick={() => handleMenuItemClick(item.onClick)}>
                                    <Stack
                                        direction="row"
                                        sx={{
                                            alignItems: 'center',
                                            gap: 2,
                                        }}
                                    >
                                        {item.icon ? (
                                            <Stack
                                                sx={{
                                                    width: 20,
                                                    height: 20,
                                                    alignItems: 'center',
                                                    flexShrink: 0,
                                                }}
                                            >
                                                {item.icon}
                                            </Stack>
                                        ) : null}
                                        <S.ItemText>{item.label}</S.ItemText>
                                    </Stack>
                                </S.MenuItem>
                            ))}

                            {/* MUI Menu clones its children to inject props — pass a flat array, never a Fragment. */}
                            {organizations && organizations.length > 0
                                ? [
                                      <Divider key="org-divider" />,
                                      <S.MenuLabel key="org-label">{organizationsLabel}</S.MenuLabel>,
                                      ...organizations.map((org) => {
                                          const isCurrent = currentOrganizationId === org.id;

                                          return (
                                              <S.MenuItem
                                                  key={org.id}
                                                  isCurrent={isCurrent}
                                                  hasAvatar
                                                  onClick={() => handleSelectOrganization(org.id)}
                                              >
                                                  <Stack
                                                      direction="row"
                                                      sx={{
                                                          alignItems: 'center',
                                                          justifyContent: 'space-between',
                                                          width: '100%',
                                                      }}
                                                  >
                                                      <Stack
                                                          direction="row"
                                                          sx={{
                                                              alignItems: 'center',
                                                              gap: 2,
                                                              minWidth: 0,
                                                              flexGrow: 1,
                                                          }}
                                                      >
                                                          <MuiAvatar sx={S.avatarSx(24)}>
                                                              {org.name?.[0] ?? ''}
                                                          </MuiAvatar>
                                                          <S.ItemText
                                                              title={org.name}
                                                              sx={{
                                                                  minWidth: 0,
                                                                  maxWidth: ORGANIZATION_NAME_MAX_WIDTH,
                                                                  overflow: 'hidden',
                                                                  textOverflow: 'ellipsis',
                                                                  whiteSpace: 'nowrap',
                                                              }}
                                                          >
                                                              {org.name}
                                                          </S.ItemText>
                                                          {org.badge ? (
                                                              <Box sx={{ flexShrink: 0, display: 'flex' }}>
                                                                  {org.badge}
                                                              </Box>
                                                          ) : null}
                                                      </Stack>
                                                      {isCurrent ? (
                                                          <Stack
                                                              sx={{
                                                                  color: 'primaryColors.accent',
                                                                  width: 24,
                                                                  height: 24,
                                                                  alignItems: 'center',
                                                                  justifyContent: 'center',
                                                                  flexShrink: 0,
                                                              }}
                                                          >
                                                              <Checkmark />
                                                          </Stack>
                                                      ) : null}
                                                  </Stack>
                                              </S.MenuItem>
                                          );
                                      }),
                                  ]
                                : null}

                            <Divider />
                            <S.MenuItem onClick={handleLogout}>
                                <Stack
                                    direction="row"
                                    sx={{
                                        alignItems: 'center',
                                        gap: 2,
                                    }}
                                >
                                    <Stack
                                        sx={{
                                            width: 20,
                                            height: 20,
                                            alignItems: 'center',
                                        }}
                                    >
                                        <LogoutIcon />
                                    </Stack>
                                    <S.ItemText>{logoutLabel}</S.ItemText>
                                </Stack>
                            </S.MenuItem>
                        </S.Menu>
                    ) : null}
                </Box>
            </ClickAwayListener>
        </>
    );
};
