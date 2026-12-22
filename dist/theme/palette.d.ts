import { Palette, PaletteOptions } from '@mui/material/styles';
import { PaletteAdditionalColors, PaletteAlerts, PaletteBorders, PaletteChartColors, PaletteElevation, PaletteFraming, PaletteNeutral, PalettePrimaryColors, PaletteShades, PaletteWidgetNeutral, PaletteWidgets } from './augmentation';
export type ChirpPaletteOptions = PaletteOptions & {
    neutral?: PaletteNeutral;
    primaryColors?: PalettePrimaryColors;
    borders?: PaletteBorders;
    alerts?: PaletteAlerts;
    framing?: PaletteFraming;
    additionalColors?: PaletteAdditionalColors;
    widgets?: PaletteWidgets;
    shadow?: string;
    chartColors?: PaletteChartColors;
    lightShades?: PaletteShades;
    widgetNeutral?: PaletteWidgetNeutral;
    elevation?: PaletteElevation;
};
export interface ChirpPalette {
    neutral: PaletteNeutral;
    primaryColors: PalettePrimaryColors;
    borders: PaletteBorders;
    alerts: PaletteAlerts;
    framing: PaletteFraming;
    additionalColors: PaletteAdditionalColors;
    widgets: PaletteWidgets;
    shadow: string;
    chartColors: PaletteChartColors;
    lightShades: PaletteShades;
    widgetNeutral: PaletteWidgetNeutral;
    elevation: PaletteElevation;
}
export declare const chirpPalette: (theme: {
    palette: Palette;
}) => ChirpPalette;
