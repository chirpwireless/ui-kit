import { chirpPalette as e } from "../../theme/palette.es.js";
import { Box as t, alpha as n, styled as r } from "@mui/material";
// src/components/InlineAlert/style.ts
var i = .1, a = r(t, { shouldForwardProp: (e) => e !== "tone" })(({ theme: t, tone: r }) => {
	let { neutral: a, alerts: o } = e(t);
	return {
		display: "flex",
		flexWrap: "wrap",
		alignItems: "center",
		gap: "12px 16px",
		boxSizing: "border-box",
		width: "100%",
		padding: "20px",
		borderRadius: "12px",
		backgroundColor: {
			warning: o.warningLight,
			alert: o.alertLight,
			neutral: n(a.grey5, i)
		}[r],
		color: a.primary,
		[t.breakpoints.down("sm")]: {
			flexDirection: "column",
			flexWrap: "nowrap",
			alignItems: "flex-start",
			gap: "12px",
			padding: "16px"
		}
	};
}), o = r(t, { shouldForwardProp: (e) => e !== "tone" })(({ theme: t, tone: n }) => {
	let { neutral: r, alerts: i } = e(t);
	return {
		display: "flex",
		flexShrink: 0,
		color: n === "neutral" ? r.grey5 : i[n],
		"& svg": {
			width: "24px",
			height: "24px"
		}
	};
}), s = r(t)(({ theme: e }) => ({
	display: "flex",
	flexDirection: "column",
	flex: "1 1 200px",
	gap: "4px",
	minWidth: 0,
	overflowWrap: "anywhere",
	[e.breakpoints.down("sm")]: {
		flex: "none",
		width: "100%"
	}
})), c = r(t)(() => ({
	display: "flex",
	alignItems: "center",
	flexWrap: "wrap",
	flexShrink: 0,
	gap: "8px",
	maxWidth: "100%"
}));
export { c as Actions, a as Alert, s as Content, o as Icon };
