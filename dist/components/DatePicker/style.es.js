import { CurrentTheme as e } from "../../styles/constants.es.js";
import { chirpPalette as t } from "../../theme/palette.es.js";
import { FIELD_LABEL_ROOM as n } from "../../styles/field.es.js";
import { Stack as r, styled as i } from "@mui/material";
// src/components/DatePicker/style.ts
var a = i(r)(({ theme: r }) => {
	let i = t(r);
	return {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		width: "100%",
		height: "36px",
		padding: "8px 16px",
		marginTop: n,
		backgroundColor: r.palette.mode === e.Dark ? i.neutral.grey1 : i.neutral.white,
		border: `1px solid ${i.borders.primary}`,
		borderRadius: "8px",
		cursor: "pointer",
		boxSizing: "border-box",
		"&:hover": { borderColor: i.primaryColors.accent }
	};
});
export { a as Trigger };
