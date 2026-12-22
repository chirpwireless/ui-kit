import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box, Stack, Typography, useTheme } from '@mui/material';

import { chirpPalette } from '../theme/palette';

const meta: Meta = {
    title: 'UI/Colors',
    tags: ['autodocs'],
};

export default meta;

const COLOR_GROUPS = [
    'neutral',
    'primaryColors',
    'borders',
    'alerts',
    'additionalColors',
    'chartColors',
    'lightShades',
    'widgetNeutral',
] as const;

const Swatches = () => {
    const palette = chirpPalette(useTheme());

    return (
        <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 8 }}>
            {COLOR_GROUPS.map((group) => (
                <Stack key={group} sx={{ gap: 2 }}>
                    <Typography variant="titleSecondary">{group}</Typography>
                    {Object.entries(palette[group] as unknown as Record<string, string>).map(([name, value]) => (
                        <Stack key={name} direction="row" sx={{ gap: 2, alignItems: 'center' }}>
                            <Box
                                sx={{
                                    width: 24,
                                    height: 24,
                                    borderRadius: 1,
                                    border: `1px solid ${palette.borders.primary}`,
                                    backgroundColor: value,
                                }}
                            />
                            <Typography variant="caption">{`${name} · ${value}`}</Typography>
                        </Stack>
                    ))}
                </Stack>
            ))}
        </Stack>
    );
};

const StatusFills = () => {
    const { alerts } = chirpPalette(useTheme());

    return (
        <Stack sx={{ gap: 2, width: 320 }}>
            {(['alertLight', 'warningLight', 'successLight'] as const).map((fill) => (
                <Box key={fill} sx={{ p: 3, borderRadius: 2, backgroundColor: alerts[fill] }}>
                    <Typography variant="body1">{fill}</Typography>
                </Box>
            ))}
        </Stack>
    );
};

const Shadows = () => {
    const { neutral, elevation, shadow } = chirpPalette(useTheme());
    const shadows = { ...elevation, dialog: `0 8px 32px ${shadow}` };

    return (
        <Stack direction="row" sx={{ gap: 8 }}>
            {Object.entries(shadows).map(([name, boxShadow]) => (
                <Box key={name} sx={{ p: 4, borderRadius: 3, backgroundColor: neutral.grey1, boxShadow }}>
                    <Typography variant="caption">{name}</Typography>
                </Box>
            ))}
        </Stack>
    );
};

export const Default: StoryObj = { render: () => <Swatches /> };

export const StatusFill: StoryObj = { render: () => <StatusFills /> };

export const Shadow: StoryObj = { render: () => <Shadows /> };
