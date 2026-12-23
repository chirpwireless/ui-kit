import { CurrentTheme as e } from "../../styles/constants.es.js";
import { chirpPalette as t } from "../../theme/palette.es.js";
import { labelRoom as n } from "../../styles/field.es.js";
import { Stack as r, styled as i } from "@mui/material";
// src/components/DatePicker/style.ts
var a = i(r, { shouldForwardProp: (e) => e !== "hasLabel" })(({ theme: r, hasLabel: i }) => {
	let a = t(r);
	return {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		width: "100%",
		height: "36px",
		padding: "8px 16px",
		marginTop: n(i),
		backgroundColor: r.palette.mode === e.Dark ? a.neutral.grey1 : a.neutral.white,
		border: `1px solid ${a.borders.primary}`,
		borderRadius: "8px",
		cursor: "pointer",
		boxSizing: "border-box",
		"&:hover": { borderColor: a.primaryColors.accent }
	};
});
export { a as Trigger };
