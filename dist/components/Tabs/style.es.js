import { chirpPalette as e } from "../../theme/palette.es.js";
import { Box as t, Tab as n, Tabs as r, styled as i } from "@mui/material";
// src/components/Tabs/style.ts
var a = {
	height: "24px",
	maxHeight: "24px",
	padding: "0 11px"
}, o = i("span")(({ theme: t }) => {
	let n = e(t);
	return {
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		minWidth: 16,
		height: 15,
		borderRadius: "3px",
		padding: "1px 4px",
		fontSize: "10px",
		lineHeight: "12px",
		fontWeight: 400,
		letterSpacing: "0.5px",
		backgroundColor: t.palette.background.primary,
		color: n.neutral.grey5,
		".Mui-selected &": {
			backgroundColor: n.neutral.white,
			color: n.primaryColors.accent
		}
	};
}), s = i(t)(({ theme: t }) => ({
	backgroundColor: t.palette.background.primary,
	borderRadius: "6px",
	gap: "4px",
	width: "fit-content",
	border: `1px solid ${e(t).borders.primary}`,
	boxSizing: "border-box",
	height: "32px",
	display: "flex",
	alignItems: "center",
	"& .MuiTabs-root": {
		padding: "0 3px",
		minHeight: "auto"
	},
	"& .MuiTab-root": a,
	[t.breakpoints.down("md")]: {
		overflow: "hidden",
		maxWidth: "100%",
		"& .MuiTab-root": {
			minWidth: "58px",
			width: "fit-content"
		}
	}
})), c = i(r)(({ theme: e }) => ({
	minWidth: "min-content",
	minHeight: "auto",
	[e.breakpoints.down("sm")]: { minWidth: 0 },
	".MuiTabs-list": { columnGap: "4px" },
	".MuiTabs-fixed": { [e.breakpoints.down("sm")]: {
		overflowX: "auto !important",
		scrollbarWidth: "none"
	} },
	".MuiTabs-scrollableX": { scrollPaddingInlineEnd: "80px" },
	".MuiTabScrollButton-root.Mui-disabled": { display: "none" },
	".MuiTabs-indicator": { display: "none" }
})), l = i(n)(({ theme: t }) => {
	let n = e(t);
	return {
		minWidth: "auto",
		minHeight: "auto",
		...a,
		border: "1px solid transparent",
		borderRadius: "4px",
		fontFamily: t.typography.fontFamily,
		fontSize: "12px",
		fontWeight: 400,
		letterSpacing: "0.4px",
		color: n.neutral.grey5,
		backgroundColor: n.neutral.grey1,
		"&:hover:not(.Mui-selected)": { borderColor: n.neutral.grey2 },
		"&.Mui-focusVisible": {
			outline: `2px solid ${n.neutral.primary}`,
			outlineOffset: "-2px"
		},
		"&.Mui-selected": {
			color: n.neutral.white,
			backgroundColor: n.primaryColors.accent
		}
	};
});
export { l as Tab, o as TabBadge, c as Tabs, s as TabsContainer };
