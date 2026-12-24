import { chirpPalette as e } from "../../theme/palette.es.js";
import { Button as t } from "../Button/Button.es.js";
import { IconButton as n, Stack as r, Typography as i, styled as a } from "@mui/material";
// src/components/Toast/style.ts
var o = (t, n) => {
	let { alerts: r, neutral: i } = e(t);
	return n === "error" ? {
		backgroundColor: r.alertFill,
		color: i.white
	} : {
		backgroundColor: r[n],
		color: i.black
	};
}, s = a(r, { shouldForwardProp: (e) => e !== "status" })(({ theme: e, status: t }) => ({
	...o(e, t),
	flexDirection: "row",
	gap: "8px",
	padding: "16px",
	width: "100%",
	boxSizing: "border-box"
})), c = a("span")({
	display: "flex",
	flexShrink: 0
}), l = a(r)({
	flex: 1,
	minWidth: 0,
	gap: "4px",
	alignItems: "flex-start"
}), u = a(i)({
	color: "inherit",
	"&::first-letter": { textTransform: "uppercase" }
}), d = a(i)({
	color: "inherit",
	maxWidth: "100%",
	overflowWrap: "anywhere"
}), f = a(t)(({ theme: t }) => {
	let { neutral: n } = e(t), r = {
		color: n.black,
		borderColor: "transparent"
	};
	return {
		"&&": {
			...r,
			marginTop: "4px",
			background: n.white
		},
		"&&:hover, &&:active": {
			...r,
			background: `color-mix(in srgb, ${n.white} 90%, ${n.black})`
		},
		"&&:focus-visible": { outlineColor: "currentColor" }
	};
}), p = a(n)({
	width: "24px",
	height: "24px",
	padding: 0,
	flexShrink: 0,
	borderRadius: "4px",
	color: "inherit",
	"&:hover": { backgroundColor: "transparent" },
	"&:focus-visible": { outline: "2px solid currentColor" }
});
export { f as ActionButton, p as CloseButton, l as Content, c as IconWrap, s as Root, d as Text, u as Title };
