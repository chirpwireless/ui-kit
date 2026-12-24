import { Box, Tooltip as MuiTooltip, SxProps, TooltipProps } from '@mui/material';

import { mergeSx } from '../../helpers/merge-sx';

type Props = TooltipProps & {
    tooltipProps?: SxProps;
    childrenProps?: SxProps;
};

export const Tooltip: React.FC<Props> = ({ children, tooltipProps, childrenProps, ...props }) => {
    return (
        <MuiTooltip slotProps={{ tooltip: { sx: tooltipProps } }} {...props}>
            <Box
                sx={mergeSx(
                    {
                        display: 'inline-block',
                        height: 'min-content',
                        width: 'min-content',
                        maxWidth: '100%',
                    },
                    childrenProps,
                )}
            >
                {children}
            </Box>
        </MuiTooltip>
    );
};
