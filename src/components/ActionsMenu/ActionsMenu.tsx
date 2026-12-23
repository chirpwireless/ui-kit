import { Menu, MenuItem, PopoverOrigin } from '@mui/material';
import { cloneElement, FC, MouseEvent, ReactElement, useState, ReactNode } from 'react';

export interface MenuAction {
    icon: ReactNode;
    label: string;
    onClick: () => void;
    disabled?: boolean;
}

interface ActionsMenuProps {
    actions: MenuAction[];
    children: ReactElement;
    transformOrigin?: PopoverOrigin;
}

export const ActionsMenu: FC<ActionsMenuProps> = ({
    actions,
    children,
    transformOrigin = { vertical: 'top', horizontal: 'left' } as PopoverOrigin,
}) => {
    const [menuPosition, setMenuPosition] = useState<{
        top: number;
        left: number;
    } | null>(null);

    const handleClick = (event: MouseEvent<HTMLElement>) => {
        event.stopPropagation();

        const rect = event.currentTarget.getBoundingClientRect();

        setMenuPosition({
            top: rect.bottom,
            left: rect.right,
        });

        const childProps = children.props as { onClick?: (event: MouseEvent<HTMLElement>) => void };

        if (childProps.onClick) {
            childProps.onClick(event);
        }
    };

    const handleClose = () => {
        setMenuPosition(null);
    };

    const handleActionClick = (action: MenuAction) => (event: MouseEvent<HTMLElement>) => {
        event.stopPropagation();
        action.onClick();
        handleClose();
    };

    return (
        <>
            {cloneElement(children as never, {
                onClick: handleClick,
            })}
            <Menu
                open={Boolean(menuPosition)}
                onClose={handleClose}
                anchorReference="anchorPosition"
                anchorPosition={menuPosition ? { top: menuPosition.top, left: menuPosition.left } : undefined}
                transformOrigin={transformOrigin}
                slotProps={{ paper: { sx: { minWidth: '160px' } } }}
            >
                {actions.map((action, index) => (
                    <MenuItem disabled={action.disabled} key={index} onClick={handleActionClick(action)}>
                        {action.icon}
                        {action.label}
                    </MenuItem>
                ))}
            </Menu>
        </>
    );
};
