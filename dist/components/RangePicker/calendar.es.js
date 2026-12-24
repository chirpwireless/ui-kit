import { CurrentTheme as e } from "../../styles/constants.es.js";
import { chirpPalette as t } from "../../theme/palette.es.js";
// src/components/RangePicker/calendar.ts
var n = {
	left: "M12 6 8 10 12 14",
	right: "M8 6 12 10 8 14",
	down: "M6 8 10 12 14 8"
}, r = "xmlns='http://www.w3.org/2000/svg' width='20' height='20' fill='none' stroke='black' stroke-linecap='round' stroke-linejoin='round'", i = (e) => `url("data:image/svg+xml,${encodeURIComponent(`<svg ${r}><path d='${n[e]}'/></svg>`)}") center / 20px no-repeat`, a = (n) => {
	let { neutral: r } = t(n);
	return n.palette.mode === e.Dark ? r.grey2 : r.white;
}, o = (e) => {
	let { neutral: n, borders: r, elevation: i } = t(e);
	return {
		backgroundColor: n.grey1,
		backgroundImage: "none",
		border: `1px solid ${r.primary}`,
		borderRadius: "12px",
		boxShadow: i.selector
	};
}, s = (e) => ({
	outline: `2px solid ${t(e).primaryColors.accentHover}`,
	outlineOffset: "1px"
});
export { a as calendarCell, o as calendarPanel, i as chevronMask, s as focusRing };
