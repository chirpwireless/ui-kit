import { chirpPalette as e } from "../../theme/palette.es.js";
import { Box as t, styled as n } from "@mui/material";
// src/components/Badge/style.ts
var r = "16px", i = n(t, { shouldForwardProp: (e) => e !== "state" })(({ theme: t, state: n }) => {
	let { neutral: i, primaryColors: a, borders: o } = e(t), s = {
		default: {
			backgroundColor: i.grey2,
			color: i.primary,
			iconColor: "inherit"
		},
		accent: {
			backgroundColor: a.accentLight,
			color: i.primary,
			iconColor: a.accent
		},
		disabled: {
			backgroundColor: "transparent",
			color: i.grey3,
			iconColor: "inherit"
		}
	}[n];
	return {
		display: "flex",
		alignItems: "center",
		gap: "4px",
		boxSizing: "border-box",
		width: "fit-content",
		maxWidth: "100%",
		height: "24px",
		padding: "0 12px",
		borderRadius: "12px",
		overflow: "hidden",
		backgroundColor: s.backgroundColor,
		color: s.color,
		boxShadow: n === "disabled" ? `inset 0 0 0 1px ${o.primary}` : "none",
		"& svg": {
			flexShrink: 0,
			width: r,
			height: r,
			color: s.iconColor
		}
	};
}), a = n(i)(() => ({
	float: "left",
	margin: "2px"
}));
export { i as Badge, a as SimpleBadge };
