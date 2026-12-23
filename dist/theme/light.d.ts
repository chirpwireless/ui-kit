import { CurrentTheme } from '../styles/constants';
export declare const lightTheme: {
    palette: {
        mode: CurrentTheme;
        neutral: {
            primary: string;
            white: string;
            grey1: string;
            grey2: string;
            grey3: string;
            grey4: string;
            grey5: string;
            black: string;
            contrast: string;
        };
        primary: {
            main: string;
            light: string;
            dark: string;
            contrastText: string;
        };
        secondary: {
            main: string;
            contrastText: string;
        };
        primaryColors: {
            accent: string;
            accentHover: string;
            accentLight: string;
            accentLightHover: string;
            accentLight2: string;
        };
        borders: {
            primary: string;
            secondary: string;
            ternary: string;
        };
        alerts: {
            success: string;
            warning: string;
            alert: string;
            successLight: string;
            warningLight: string;
            alertLight: string;
            alertLightHover: string;
            alertText: string;
            alertFill: string;
            alertFillHover: string;
        };
        shadow: string;
        framing: {
            grayGradient: string;
            opacityGradient: string;
        };
        additionalColors: {
            blue: string;
            lightYellow: string;
            yellow: string;
            lightBlue: string;
            air: string;
            purple: string;
            pink: string;
            buttonSecondary: string;
            buttonSecondaryHv: string;
        };
        widgets: {
            text: string;
            values: {
                min: string;
                avg: string;
                max: string;
            };
            gradientPoints: {
                min: string;
                avg: string;
                max: string;
            };
        };
        grey: {
            50: string;
            100: string;
            200: string;
            300: string;
            400: string;
            500: string;
            600: string;
            700: string;
            800: string;
            900: string;
        };
        background: {
            default: string;
            paper: string;
            primary: string;
            secondary: string;
        };
        text: {
            primary: string;
            secondary: string;
        };
        chartColors: import('./augmentation').PaletteChartColors;
        lightShades: import('./augmentation').PaletteShades;
        widgetNeutral: import('./augmentation').PaletteWidgetNeutral;
        elevation: import('./augmentation').PaletteElevation;
    };
};
