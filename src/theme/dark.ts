import { CurrentTheme } from '../styles/constants';
import { darkModeTokens } from './tokens';
import './augmentation';

// Default ("kilo") dark palette: blue accent.
export const darkTheme = {
    palette: {
        ...darkModeTokens,
        mode: CurrentTheme.Dark,
        neutral: {
            primary: 'rgba(251, 251, 251, 1)',
            white: 'rgba(251, 251, 251, 1)',
            grey1: 'rgba(23, 23, 23, 1)',
            grey2: 'rgba(35, 35, 35, 1)',
            grey3: 'rgba(101, 101, 101, 1)',
            grey4: 'rgba(158, 158, 158, 1)',
            grey5: 'rgba(186, 186, 186, 1)',
            black: 'rgba(16, 16, 16, 1)',
            contrast: 'rgba(251, 251, 251, 1)',
        },
        primary: {
            main: 'rgba(103, 138, 251, 1)',
            light: 'rgba(251, 251, 251, 1)',
            dark: 'rgba(16, 16, 16, 1)',
            contrastText: 'rgba(101, 101, 101, 1)',
        },
        secondary: {
            main: 'rgba(251, 251, 251, 1)',
            contrastText: 'rgba(16, 16, 16, 1)',
        },
        primaryColors: {
            accent: 'rgba(103, 138, 251, 1)',
            accentHover: 'rgba(50, 98, 255, 1)',
            accentLight: 'rgba(103, 138, 251, 0.1)',
            accentLightHover: 'rgba(103, 138, 251, 0.2)',
            accentLight2: 'rgba(103, 138, 251, 0.05)',
        },
        borders: {
            primary: 'rgba(186, 186, 186, 0.1)',
            secondary: 'rgba(186, 186, 186, 0.3)',
            ternary: 'rgba(35, 35, 35, 1)',
        },
        alerts: {
            success: 'rgba(1, 190, 17, 1)',
            warning: 'rgba(255, 168, 36, 1)',
            alert: 'rgba(219, 55, 55, 1)',
            successLight: 'rgba(1, 190, 17, 0.1)',
            warningLight: 'rgba(255, 168, 36, 0.1)',
            alertLight: 'rgba(219, 55, 55, 0.1)',
            alertLightHover: 'rgba(219, 55, 55, 0.15)',
            alertText: 'rgba(229, 114, 114, 1)',
            alertFill: 'rgba(199, 51, 51, 1)',
            alertFillHover: 'rgba(178, 47, 47, 1)',
        },
        shadow: 'rgba(0, 0, 0, 0.14)',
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
            buttonSecondaryHv: 'rgba(103, 138, 251, 0.2)',
        },
        widgets: {
            text: 'rgba(251, 251, 251, 1)',
            values: {
                min: 'rgba(166, 173, 219, 1)',
                avg: 'rgba(236, 227, 209, 1)',
                max: 'rgba(255, 163, 134, 1)',
            },
            gradientPoints: {
                min: 'rgba(161, 169, 219, 1)',
                avg: 'rgba(243, 233, 207, 1)',
                max: 'rgba(255, 162, 133, 1)',
            },
        },
        grey: {
            50: '#FFFFFF',
            100: '#F9F9F9',
            200: '#F5F6F6',
            300: '#F3F3F3',
            400: '#E2E2E3',
            500: '#C5C6C7',
            600: '#B2B3B5',
            700: '#797A7D',
            800: '#525458',
            900: '#292A2D',
        },
        background: {
            default: 'rgba(16, 16, 16, 1)',
            paper: 'rgba(35, 35, 35, 1)',
            primary: 'rgba(16, 16, 16, 1)',
            secondary: 'rgba(35, 35, 35, 1)',
        },
        text: {
            primary: 'rgba(251, 251, 251, 1)',
            secondary: 'rgba(186, 186, 186, 1)',
        },
    },
};
