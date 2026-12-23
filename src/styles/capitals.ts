import type { Theme } from '@mui/material';

/** Alliance No.2 draws its capitals this many px above the middle of the line; a theme with another font has no such gap. */
export const capitalsLift = (theme: Theme) => (/Alliance/.test(String(theme.typography.fontFamily)) ? 2 : 0);
