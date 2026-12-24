import { chirpPalette as e } from "../../theme/palette.es.js";
import { Box as t, styled as n } from "@mui/material";
// src/components/StatusPill/style.ts
var r = n(t, { shouldForwardProp: (e) => e !== "tone" })(({ theme: t, tone: n }) => {
	let { neutral: r, alerts: i } = e(t), a = {
		success: {
			fill: i.successLight,
			dot: i.success
		},
		warning: {
			fill: i.warningLight,
			dot: i.warning
		},
		alert: {
			fill: i.alertLight,
			dot: i.alert
		},
		neutral: {
			fill: r.grey2,
			dot: r.grey4
		}
	}[n];
	return {
		display: "flex",
		alignItems: "center",
		gap: "6px",
		boxSizing: "border-box",
		width: "fit-content",
		maxWidth: "100%",
		padding: "2px 8px",
		borderRadius: "20px",
		overflow: "hidden",
		backgroundColor: a.fill,
		color: r.primary,
		"&::before": {
			content: "\"\"",
			flexShrink: 0,
			width: "8px",
			height: "8px",
			borderRadius: "50%",
			backgroundColor: a.dot
		}
	};
});
export { r as Pill };
