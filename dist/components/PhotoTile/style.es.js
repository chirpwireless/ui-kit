import { CurrentTheme as e } from "../../styles/constants.es.js";
import { chirpPalette as t } from "../../theme/palette.es.js";
import { DangerIconButton as n } from "../Button/DangerIconButton.es.js";
import { Box as r, alpha as i, styled as a } from "@mui/material";
// src/components/PhotoTile/style.ts
var o = a(r)(({ theme: e }) => ({
	position: "relative",
	overflow: "hidden",
	borderRadius: "8px",
	backgroundColor: t(e).neutral.grey2
})), s = a(r)({
	isolation: "isolate",
	height: "100%"
}), c = a(r)(({ theme: n }) => {
	let { neutral: r } = t(n);
	return {
		position: "absolute",
		inset: 0,
		display: "grid",
		placeItems: "center",
		backgroundColor: i(n.palette.mode === e.Dark ? r.grey1 : r.white, .7),
		color: r.primary
	};
}), l = a(r)({
	position: "absolute",
	insetInlineEnd: "8px",
	bottom: "8px"
}), u = a(n, { shouldForwardProp: (e) => e !== "isCancel" })(({ theme: n, isCancel: r }) => {
	let { neutral: i } = t(n);
	return {
		"&, &:hover, &:active": {
			background: n.palette.mode === e.Dark ? i.grey1 : i.white,
			...r && { color: i.primary }
		},
		"@media (pointer: coarse)": { "&::after": {
			content: "\"\"",
			position: "absolute",
			inset: "-8px"
		} }
	};
});
export { l as Corner, s as Picture, u as RemoveButton, o as Tile, c as Veil };
