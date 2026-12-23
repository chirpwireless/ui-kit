import { chirpPalette as e } from "../../theme/palette.es.js";
import { Box as t, alpha as n, styled as r } from "@mui/material";
// src/components/StatusIcon/style.ts
var i = .2, a = r(t, { shouldForwardProp: (e) => e !== "type" })(({ theme: t, type: r }) => {
	let { primaryColors: a, alerts: o, neutral: s } = e(t), c = {
		accent: a.accent,
		success: o.success,
		warning: o.warning,
		delete: o.alert,
		refused: s.grey4
	}[r];
	return {
		display: "flex",
		flexShrink: 0,
		alignItems: "center",
		justifyContent: "center",
		width: "72px",
		height: "72px",
		borderRadius: "50%",
		color: c,
		backgroundImage: `linear-gradient(180deg, ${n(c, i)} 0%, ${n(c, 0)} 100%)`
	};
});
export { a as Halo };
