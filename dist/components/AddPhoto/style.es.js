import { CurrentTheme as e } from "../../styles/constants.es.js";
import { chirpPalette as t } from "../../theme/palette.es.js";
import { ButtonBase as n, alpha as r, buttonBaseClasses as i, styled as a } from "@mui/material";
// src/components/AddPhoto/style.ts
var o = [
	"isCompact",
	"isOver",
	"hasError"
], s = a(n, { shouldForwardProp: (e) => !o.includes(String(e)) })(({ theme: n, isCompact: a, isOver: o, hasError: s }) => {
	let { primaryColors: c, neutral: l, alerts: u } = t(n);
	return {
		boxSizing: "border-box",
		display: "flex",
		flexDirection: "column",
		justifyContent: "center",
		gap: "8px",
		width: a ? "48px" : "100%",
		height: a ? "48px" : void 0,
		padding: a ? 0 : "40px",
		border: `1px dashed ${s ? u.alertText : l.grey3}`,
		borderRadius: "8px",
		backgroundColor: n.palette.mode === e.Dark ? l.grey2 : l.white,
		color: a && s ? u.alertText : l.grey5,
		textAlign: "center",
		transition: "border-color 0.125s, background-color 0.125s, color 0.125s",
		"& > svg": {
			flexShrink: 0,
			width: a ? "24px" : "32px",
			height: a ? "24px" : "32px",
			marginBottom: a ? 0 : "4px"
		},
		[`&:hover:not(.${i.disabled})`]: {
			borderColor: c.accent,
			...!(a && s) && { color: l.primary }
		},
		[`&.${i.focusVisible}`]: {
			outline: `2px solid ${c.accentHover}`,
			outlineOffset: "2px"
		},
		[`&.${i.disabled}`]: {
			opacity: .3,
			pointerEvents: "auto",
			cursor: "default"
		},
		...o && {
			borderStyle: "solid",
			borderColor: c.accent,
			backgroundColor: r(c.accent, .1),
			color: l.primary
		}
	};
}), c = a("span")({
	position: "absolute",
	width: "1px",
	height: "1px",
	overflow: "hidden",
	clipPath: "inset(50%)",
	whiteSpace: "nowrap"
});
export { c as SpokenError, s as Zone };
