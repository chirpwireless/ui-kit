import { chirpPalette as e } from "../../theme/palette.es.js";
import { calendarPanel as t } from "./calendar.es.js";
import { List as n, ListItem as r, ListItemButton as i, Menu as a, styled as o } from "@mui/material";
// src/components/RangePicker/style.ts
var s = o(a)(({ theme: e }) => ({
	"& .MuiPaper-root": {
		...t(e),
		marginTop: "8px",
		width: "576px",
		height: "auto",
		padding: "16px",
		".MuiMenu-list": {
			display: "block",
			padding: 0
		}
	},
	[e.breakpoints.down("lg")]: { "& .MuiPaper-root": {
		width: "100%",
		maxWidth: "100%",
		padding: "16px 20px",
		left: "0 !important",
		right: "0 !important",
		zIndex: "901"
	} }
})), c = o(n)({
	display: "flex",
	flexDirection: "column",
	gap: "4px",
	width: "100%",
	padding: 0
}), l = o(r)({
	padding: 0,
	margin: 0
}), u = o(i)(({ theme: t }) => {
	let { neutral: n, primaryColors: r } = e(t), i = {
		backgroundColor: r.accentLight,
		color: n.primary
	};
	return {
		...t.typography.body1,
		display: "block",
		textAlign: "start",
		minHeight: "36px",
		padding: "8px",
		borderRadius: "8px",
		color: n.grey5,
		"&::first-letter": { textTransform: "uppercase" },
		"&:hover, &.Mui-focusVisible": i,
		"&.Mui-selected, &.Mui-selected:hover, &.Mui-selected.Mui-focusVisible": i,
		svg: { float: "inline-end" }
	};
});
export { c as CalendarQuickSelect, u as CalendarQuickSelectButton, l as CalendarQuickSelectItem, s as RangePickerMenu };
