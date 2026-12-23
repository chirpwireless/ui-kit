import type { Theme } from '@mui/material';

// Only the first font of the stack: elsewhere Alliance is a fallback of another font
const DRAWN_IN_ALLIANCE = /^\s*["']?Alliance/;

/** Alliance No.2 draws its capitals this many px above the middle of the line; other fonts have no such gap. */
export const capitalsLift = (theme: Theme) => (DRAWN_IN_ALLIANCE.test(String(theme.typography.fontFamily)) ? 2 : 0);
