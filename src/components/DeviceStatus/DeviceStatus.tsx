import { Box, Typography, useTheme } from '@mui/material';

import { chirpPalette } from '../../theme/palette';
import { Tooltip } from '../Tooltip';

import * as S from './style';

const FULL = 100;
const HALF = 50;
const LOW = 25;

const CENTER = S.SIZE / 2;
const RADIUS = 9.5;
const SEGMENTS = 12;
const SEGMENT = '0.8 0.2';

const BOLT =
    'M10.8225 5.32509L7.08063 10.8307C7.04636 10.8812 7.08248 10.9494 7.14345 10.9494H9.77459C9.82327 10.9494 9.85939 10.9945 9.84868 11.042L9.04214 14.6202C9.0238 14.7015 9.13103 14.7487 9.17862 14.6802L12.9172 9.29648C12.9521 9.24612 12.9161 9.17722 12.8548 9.17722H10.2248C10.1763 9.17722 10.1402 9.13241 10.1506 9.08505L10.9595 5.384C10.9774 5.30235 10.8695 5.25597 10.8225 5.32509Z';
const STRIKE = 'M5.5 5.5L14.5 14.5';

export interface DeviceStatusProps {
    isOnline: boolean;
    /** The status in words: `Online`, `Last seen 2 days ago` */
    label: string;
    /** Battery charge in percent; leave it out for a device on mains power */
    charge?: number;
    /** For a narrow table cell: the label moves to the tooltip and the accessible name */
    isIconOnly?: boolean;
}

const wholePercent = (charge: number) => Math.round(Math.min(FULL, Math.max(0, charge)));

const PowerMark = ({ isOnline }: Pick<DeviceStatusProps, 'isOnline'>) => {
    const { alerts, neutral } = chirpPalette(useTheme());

    return (
        <S.Glyph viewBox={`0 0 ${S.SIZE} ${S.SIZE}`} aria-hidden>
            <circle cx={CENTER} cy={CENTER} r={RADIUS} stroke={neutral.grey3} />
            <path d={BOLT} fill={isOnline ? alerts.success : neutral.grey4} />
            {isOnline ? null : <path d={STRIKE} stroke={neutral.grey5} strokeLinecap="round" />}
        </S.Glyph>
    );
};

const ChargeMark = ({ isOnline, charge }: { isOnline: boolean; charge: number }) => {
    const { alerts, neutral } = chirpPalette(useTheme());

    const level = charge < HALF ? alerts.warning : alerts.success;
    const ring = charge < LOW ? alerts.alert : level;
    const digits = charge < LOW ? alerts.alertText : neutral.primary;
    // An empty battery keeps one segment: without it the ring says nothing
    const lit = Math.max(1, Math.ceil((charge / FULL) * SEGMENTS));

    return (
        <S.Charge aria-hidden>
            <S.Glyph viewBox={`0 0 ${S.SIZE} ${S.SIZE}`}>
                <circle cx={CENTER} cy={CENTER} r={RADIUS} stroke={neutral.grey3} />
                <circle
                    cx={CENTER}
                    cy={CENTER}
                    r={RADIUS}
                    pathLength={SEGMENTS}
                    stroke={isOnline ? ring : neutral.grey5}
                    strokeDasharray={`${Array.from({ length: lit }, () => SEGMENT).join(' ')} 0 ${SEGMENTS}`}
                    transform={`rotate(-90 ${CENTER} ${CENTER})`}
                />
            </S.Glyph>
            <S.Digits isFull={charge === FULL} style={{ color: isOnline ? digits : neutral.grey5 }}>
                {charge}
            </S.Digits>
        </S.Charge>
    );
};

/** Whether a device is in touch and how much battery it has left. */
export const DeviceStatus = ({ isOnline, label, charge, isIconOnly = false }: DeviceStatusProps) => {
    const percent = charge === undefined ? undefined : wholePercent(charge);
    const power = percent === undefined ? undefined : `${percent}%`;

    if (isIconOnly) {
        const name = power ? `${label}, ${power}` : label;

        return (
            <Tooltip title={name}>
                <Box role="img" aria-label={name} sx={{ display: 'flex' }}>
                    {/* A touch screen has no tooltip: silence is told by the shape of the mark */}
                    {percent === undefined || !isOnline ? (
                        <PowerMark isOnline={isOnline} />
                    ) : (
                        <ChargeMark isOnline charge={percent} />
                    )}
                </Box>
            </Tooltip>
        );
    }

    return (
        <S.Row>
            {percent === undefined ? (
                <PowerMark isOnline={isOnline} />
            ) : (
                <Box component="span" role="img" aria-label={power} sx={{ display: 'flex' }}>
                    <ChargeMark isOnline={isOnline} charge={percent} />
                </Box>
            )}
            <Typography component="span" variant="caption" sx={{ color: 'inherit' }}>
                {label}
            </Typography>
        </S.Row>
    );
};
