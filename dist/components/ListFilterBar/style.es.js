import { CurrentTheme as e } from "../../styles/constants.es.js";
import { chirpPalette as t } from "../../theme/palette.es.js";
import { OPTIONS_MAX_HEIGHT as n } from "./sizes.es.js";
import { Box as r, MenuItem as i, alpha as a, styled as o } from "@mui/material";
// src/components/ListFilterBar/style.ts
var s = o(r, { shouldForwardProp: (e) => e !== "isUnavailable" })(({ theme: n, isUnavailable: r }) => {
	let i = t(n), o = n.palette.mode === e.Dark ? i.neutral.grey1 : i.neutral.white;
	return {
		display: "inline-flex",
		alignItems: "center",
		maxWidth: `min(100%, ${n.spacing(90)})`,
		minHeight: n.spacing(7),
		borderRadius: n.spacing(1.5),
		border: "1px solid",
		borderColor: r ? i.alerts.warning : i.borders.secondary,
		backgroundColor: r ? a(i.alerts.warning, .1) : o,
		color: i.neutral.primary,
		overflow: "hidden",
		"& .Mui-focusVisible": {
			outline: `${n.spacing(.5)} solid ${i.primaryColors.accent}`,
			outlineOffset: n.spacing(-.5),
			borderRadius: "inherit"
		}
	};
}), c = o(i)(({ theme: e }) => ({
	minWidth: e.spacing(60),
	minHeight: e.spacing(9),
	justifyContent: "space-between",
	gap: e.spacing(2),
	borderRadius: e.spacing(2)
})), l = o("label")(({ theme: e }) => ({
	display: "flex",
	alignItems: "center",
	gap: e.spacing(1),
	minHeight: e.spacing(9),
	cursor: "pointer"
})), u = o("div")(({ theme: e }) => ({
	maxHeight: e.spacing(n),
	overflowY: "auto"
})), d = o("span")(({ theme: e }) => ({
	display: "inline-flex",
	"& svg": {
		width: e.spacing(4),
		height: e.spacing(4)
	}
})), f = o("span")(({ theme: e }) => ({
	display: "inline-flex",
	"& svg": {
		width: e.spacing(5),
		height: e.spacing(5)
	}
}));
export { f as CloseIconBox, c as FieldMenuItem, u as OptionList, l as OptionRow, s as Phrase, d as SmallIcon };
