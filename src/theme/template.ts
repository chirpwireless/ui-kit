import type { ThemeOptions } from '@mui/material/styles';

import './augmentation';

export const themeTemplate: ThemeOptions = {
    spacing: 4,
    typography: {
        fontSize: 16,
        fontFamily: '"Alliance No.2", Arial, sans-serif',
        h1: {
            fontSize: 40,
            lineHeight: '48px',
            fontWeight: 500,
        },
        h2: {
            fontSize: 24,
            lineHeight: '32px',
            fontWeight: 400,
        },
        h3: {
            fontSize: 20,
            lineHeight: '24px',
            fontWeight: 400,
            letterSpacing: '0.15px',
        },
        h4: {
            fontSize: 18,
            lineHeight: '20px',
            fontWeight: 400,
            letterSpacing: '0.3px',
        },
        h5: {
            fontSize: 24,
            lineHeight: '32px',
            fontWeight: 500,
            letterSpacing: 0,
        },
        paragraphPrimary: {
            fontSize: 14,
            lineHeight: '20px',
            fontWeight: 400,
            letterSpacing: '0.07px',
            fontFamily: '"Simplon mono", Arial, sans-serif',
        },
        paragraphSecondary: {
            fontSize: 12,
            lineHeight: '20px',
            fontWeight: 400,
            letterSpacing: '0.06px',
            fontFamily: '"Simplon mono", Arial, sans-serif',
        },
        paragraphAlliancePrimary: {
            fontSize: 13,
            lineHeight: '20px',
            fontWeight: 400,
            letterSpacing: '0.065px',
            fontFamily: '"Alliance No.2", Arial, sans-serif',
        },
        paragraphAllianceSecondary: {
            fontSize: 12,
            lineHeight: '16px',
            fontWeight: 400,
            letterSpacing: '0.06px',
            fontFamily: '"Alliance No.2", Arial, sans-serif',
        },
        titleSecondary: {
            fontSize: 16,
            lineHeight: '20px',
            fontWeight: 500,
            letterSpacing: '0.08px',
            fontFamily: '"Alliance No.2", Arial, sans-serif',
        },
        titleTertiary: {
            fontSize: 14,
            lineHeight: '20px',
            fontWeight: 500,
            letterSpacing: '0.07px',
            fontFamily: '"Alliance No.2", Arial, sans-serif',
        },
        subtitle1: {
            fontSize: 16,
            lineHeight: '20px',
            fontWeight: 400,
            letterSpacing: '0.3px',
        },
        // Removed from the scale: left out, MUI would bring its own subtitle2 back.
        subtitle2: undefined,
        body1: {
            fontSize: 14,
            lineHeight: '20px',
            fontWeight: 400,
            letterSpacing: '0.2px',
        },
        body2: {
            fontSize: 14,
            fontWeight: 400,
            lineHeight: '20px',
            letterSpacing: '0.2px',
            fontFamily: '"Alliance No.2", Arial, sans-serif',
        },
        button: {
            fontSize: 13,
            lineHeight: '20px',
            fontWeight: 500,
            textTransform: 'none',
            letterSpacing: '0.4px',
            fontFamily: '"Alliance No.2", Arial, sans-serif',
        },
        caption: {
            fontSize: 12,
            lineHeight: '16px',
            fontWeight: 400,
            letterSpacing: '0.4px',
            fontFamily: '"Alliance No.2", Arial, sans-serif',
        },
        overline: {
            fontSize: 10,
            lineHeight: '12px',
            fontWeight: 400,
            letterSpacing: '0.5px',
            textTransform: 'none',
            fontFamily: '"Alliance No.2", Arial, sans-serif',
        },
        underline: {
            fontSize: 10,
            lineHeight: '10px',
            fontWeight: 400,
            letterSpacing: 0,
            fontFamily: '"Alliance No.2", Arial, sans-serif',
        },
    },
    breakpoints: {
        values: {
            xs: 0,
            sm: 576,
            md: 768,
            xm: 1024,
            lg: 1248,
            xl: 1440,
            xxl: 1536,
        },
    },
};
