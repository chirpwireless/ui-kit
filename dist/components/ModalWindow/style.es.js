import { chirpPalette as e } from "../../theme/palette.es.js";
import { Box as t, Dialog as n, Stack as r, dialogClasses as i, styled as a } from "@mui/material";
// src/components/ModalWindow/style.ts
var o = a(n, { shouldForwardProp: (e) => e !== "width" })(({ theme: t, width: n }) => ({
	[`& .${i.container}`]: { [t.breakpoints.down("md")]: { alignItems: "flex-end" } },
	[`& .${i.paper}`]: {
		width: "100%",
		minWidth: 0,
		maxWidth: n,
		padding: "24px",
		borderRadius: "12px",
		backgroundColor: e(t).neutral.grey1,
		border: "none",
		boxShadow: "none",
		[t.breakpoints.down("md")]: {
			margin: 0,
			minWidth: "100%",
			maxHeight: "100dvh",
			overflowY: "auto",
			padding: "40px 20px",
			borderRadius: "12px 12px 0 0"
		}
	}
})), s = a(r)(() => ({ gap: "24px" })), c = a(t)(() => ({
	display: "flex",
	justifyContent: "center"
})), l = a(r)(() => ({
	gap: "12px",
	textAlign: "center",
	overflowWrap: "anywhere"
})), u = a(r)(() => ({ gap: "8px" })), d = {
	row: "column-reverse",
	"row-reverse": "column",
	column: "column",
	"column-reverse": "column-reverse"
}, f = {
	row: "wrap-reverse",
	"row-reverse": "wrap",
	column: "nowrap",
	"column-reverse": "nowrap"
}, p = a(t, { shouldForwardProp: (e) => e !== "direction" })(({ theme: e, direction: t }) => {
	let n = t === "row" || t === "row-reverse";
	return {
		display: "flex",
		flexDirection: t,
		flexWrap: f[t],
		gap: "12px",
		...n && { "& > button": {
			flex: "1 1 calc(50% - 6px)",
			minWidth: "max-content"
		} },
		[e.breakpoints.down("sm")]: {
			flexDirection: d[t],
			flexWrap: "nowrap",
			alignItems: "center",
			"& > button": { flex: "none" }
		}
	};
}), m = a("span")(() => ({ position: "relative" })), h = a("span")(() => ({
	position: "absolute",
	top: "50%",
	right: "100%",
	display: "flex",
	marginRight: "4px",
	transform: "translateY(-50%)"
}));
export { p as Actions, s as Column, o as Dialog, l as Header, c as Icon, m as Label, h as LoaderSlot, u as Titles };
