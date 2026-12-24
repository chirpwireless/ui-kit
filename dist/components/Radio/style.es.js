import { chirpPalette as e } from "../../theme/palette.es.js";
import { Radio as t, radioClasses as n, styled as r } from "@mui/material";
// src/components/Radio/style.ts
var i = ".radio-ring", a = r("span", { shouldForwardProp: (e) => e !== "isChecked" && e !== "fontSize" })(({ theme: t, isChecked: n = !1 }) => {
	let { primaryColors: r, neutral: i } = e(t);
	return {
		position: "relative",
		display: "block",
		boxSizing: "border-box",
		width: "18px",
		height: "18px",
		border: `1px solid ${n ? r.accent : i.grey5}`,
		borderRadius: "50%",
		...n && { "&::after": {
			content: "\"\"",
			position: "absolute",
			inset: "4px",
			borderRadius: "50%",
			backgroundColor: r.accent
		} }
	};
}), o = r(t)(({ theme: t }) => {
	let { primaryColors: r, neutral: a } = e(t);
	return {
		flexShrink: 0,
		padding: 0,
		[`&:hover:not(.${n.checked}) ${i}`]: {
			borderWidth: "2px",
			borderColor: r.accent
		},
		[`&.Mui-focusVisible ${i}`]: {
			outline: `2px solid ${r.accentHover}`,
			outlineOffset: "2px"
		},
		[`&.${n.disabled} ${i}`]: {
			borderColor: a.grey3,
			"&::after": { backgroundColor: a.grey3 }
		}
	};
});
export { o as Radio, a as Ring };
