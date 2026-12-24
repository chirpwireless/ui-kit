import { CurrentTheme } from '../styles/constants';
import { lightModeTokens } from './tokens';
import './augmentation';

// Default ("kilo") light palette: blue accent.
export const lightTheme = {
    palette: {
        ...lightModeTokens,
        mode: CurrentTheme.Light,
        neutral: {
            primary: 'rgba(16, 16, 16, 1)',
            white: 'rgba(251, 251, 251, 1)',
            grey1: 'rgba(244, 244, 244, 1)',
            grey2: 'rgba(228, 228, 228, 1)',
            grey3: 'rgba(186, 186, 186, 1)',
            grey4: 'rgba(158, 158, 158, 1)',
            grey5: 'rgba(101, 101, 101, 1)',
            black: 'rgba(16, 16, 16, 1)',
            contrast: 'rgba(16, 16, 16, 1)',
        },
        primary: {
            main: 'rgba(103, 138, 251, 1)',
            light: 'rgba(16, 16, 16, 1)',
            dark: 'rgba(99, 99, 99, 1)',
            contrastText: 'rgba(16, 16, 16, 1)',
        },
        secondary: {
            main: 'rgba(255, 255, 255, 1)',
            contrastText: 'rgba(0, 0, 0, 1)',
        },
        primaryColors: {
            accent: 'rgba(103, 138, 251, 1)',
            accentHover: 'rgba(50, 98, 255, 1)',
            accentLight: 'rgba(103, 138, 251, 0.1)',
            accentLightHover: 'rgba(103, 138, 251, 0.2)',
            accentLight2: 'rgba(103, 138, 251, 0.05)',
        },
        borders: {
            primary: 'rgba(186, 186, 186, 0.3)',
            secondary: 'rgba(186, 186, 186, 0.5)',
            ternary: 'rgba(228, 228, 228, 1)',
        },
        alerts: {
            success: 'rgba(1, 190, 17, 1)',
            warning: 'rgba(255, 168, 36, 1)',
            alert: 'rgba(219, 55, 55, 1)',
            successLight: 'rgba(1, 190, 17, 0.1)',
            warningLight: 'rgba(255, 168, 36, 0.1)',
            alertLight: 'rgba(219, 55, 55, 0.1)',
            alertLightHover: 'rgba(219, 55, 55, 0.15)',
            alertText: 'rgba(158, 43, 43, 1)',
            alertFill: 'rgba(199, 51, 51, 1)',
            alertFillHover: 'rgba(178, 47, 47, 1)',
        },
        shadow: 'rgba(101, 101, 101, 0.14)',
        framing: {
            grayGradient: 'linear-gradient(84.16deg, #F4F4F4 -2.19%, #D7D7D7 89.54%)',
            opacityGradient: 'linear-gradient(180deg, rgba(166, 166, 166, 0.5) 0%, rgba(166, 166, 166, 0) 100%)',
        },
        additionalColors: {
            blue: 'rgba(88, 112, 255, 1)',
            lightYellow: 'rgba(253, 255, 132, 1)',
            yellow: 'rgba(255, 210, 98, 1)',
            lightBlue: 'rgba(123, 204, 255, 1)',
            air: 'rgba(152, 218, 216, 1)',
            purple: 'rgba(204, 166, 255, 1)',
            pink: 'rgba(250, 156, 208, 1)',
            buttonSecondary: 'rgba(103, 138, 251, 0.1)',
            buttonSecondaryHv: 'rgba(103, 138, 251, 0.15)',
        },
        widgets: {
            text: 'rgba(16, 16, 16, 1)',
            values: {
                min: 'rgba(95, 117, 255, 1)',
                avg: 'rgba(182, 133, 151, 1)',
                max: 'rgba(219, 55, 55, 1)',
            },
            gradientPoints: {
                min: 'rgba(95, 117, 255, 1)',
                avg: 'rgba(243, 233, 207, 1)',
                max: 'rgba(219, 55, 55, 1)',
            },
        },
        grey: {
            50: '#000000',
            100: '#060606',
            200: '#0A0909',
            300: '#0C0C0C',
            400: '#1D1D1C',
            500: '#3A3938',
            600: '#4D4C4A',
            700: '#868583',
            800: '#ADABA6',
            900: '#D5D4CF',
        },
        background: {
            default: 'rgba(251, 251, 251, 1)',
            paper: 'rgba(251, 251, 251, 1)',
            primary: 'rgba(251, 251, 251, 1)',
            secondary: 'rgba(251, 251, 251, 1)',
        },
        text: {
            primary: 'rgba(16, 16, 16, 1)',
            secondary: 'rgba(101, 101, 101, 1)',
        },
    },
};
