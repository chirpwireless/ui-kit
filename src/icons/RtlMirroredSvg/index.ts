import { styled } from '@mui/material/styles';

export const RtlMirroredSvg = styled('svg')({ '[dir="rtl"] &': { transform: 'scaleX(-1)' } });
