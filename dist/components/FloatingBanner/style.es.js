import { CurrentTheme as e } from "../../styles/constants.es.js";
import { chirpPalette as t } from "../../theme/palette.es.js";
import { Box as n, styled as r } from "@mui/material";
// src/components/FloatingBanner/style.ts
var i = r(n)(({ theme: e }) => ({
	position: "sticky",
	bottom: 0,
	zIndex: 1,
	display: "flex",
	justifyContent: "center",
	flexShrink: 0,
	boxSizing: "border-box",
	width: "100%",
	marginTop: "auto",
	padding: "24px 16px",
	pointerEvents: "none",
	[e.breakpoints.down("sm")]: { paddingBottom: "16px" }
})), a = r(n)(({ theme: n }) => {
	let { neutral: r, primaryColors: i } = t(n);
	return {
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
		gap: "8px",
		boxSizing: "border-box",
		width: "300px",
		maxWidth: "100%",
		padding: "12px 16px",
		border: `1px solid ${i.accent}`,
		borderRadius: "12px",
		backgroundColor: n.palette.mode === e.Dark ? r.grey1 : r.white,
		pointerEvents: "auto"
	};
}), o = r(n)(() => ({
	display: "flex",
	flexWrap: "wrap",
	justifyContent: "center",
	columnGap: "8px",
	textAlign: "center"
}));
export { a as Card, o as Heading, i as Place };
