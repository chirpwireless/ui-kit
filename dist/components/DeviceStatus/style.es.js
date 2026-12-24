import { chirpPalette as e } from "../../theme/palette.es.js";
import { styled as t } from "@mui/material";
// src/components/DeviceStatus/style.ts
var n = 20, r = t("span")(({ theme: t }) => ({
	display: "flex",
	alignItems: "center",
	gap: "12px",
	minWidth: 0,
	color: e(t).neutral.grey5
})), i = t("svg")({
	display: "block",
	flexShrink: 0,
	width: "20px",
	height: "20px",
	fill: "none"
}), a = t("span")({
	display: "grid",
	placeItems: "center",
	flexShrink: 0,
	width: "20px",
	height: "20px",
	"& > *": { gridArea: "1 / 1" }
}), o = t("span", { shouldForwardProp: (e) => e !== "isFull" })(({ theme: e, isFull: t }) => ({
	fontFamily: e.typography.overline.fontFamily,
	fontSize: t ? "9px" : "10px",
	lineHeight: 1,
	letterSpacing: t ? "-0.4px" : 0
}));
export { a as Charge, o as Digits, i as Glyph, r as Row, n as SIZE };
