import { CurrentTheme as e } from "../../styles/constants.es.js";
import { chirpPalette as t } from "../../theme/palette.es.js";
import { disabledField as n, labelRoom as r } from "../../styles/field.es.js";
import { Select as i, styled as a } from "@mui/material";
// src/components/Select/style.ts
var o = a(i, { shouldForwardProp: (e) => e !== "hasLabel" })(({ theme: i, size: a, hasLabel: o = !1 }) => {
	let s = t(i);
	return {
		backgroundColor: i.palette.mode === e.Dark ? s.neutral.grey1 : s.neutral.white,
		borderRadius: "8px",
		border: "none",
		fontFamily: i.typography.fontFamily,
		marginTop: r(o),
		boxSizing: "border-box",
		"&.MuiInputBase-root": {
			height: "36px",
			minHeight: "36px",
			boxSizing: "border-box",
			border: `1px solid ${s.borders.primary}`,
			gap: "8px",
			...a === "small" && {
				height: "32px",
				minHeight: "32px"
			},
			"&:hover": { borderColor: s.primaryColors.accent },
			"&.Mui-focused": { borderColor: s.primaryColors.accent },
			"&.Mui-error": { borderColor: s.alerts.alert },
			"&.Mui-disabled": n(i)
		},
		".MuiSelect-select": {
			padding: "8px 44px 8px 16px",
			fontFamily: i.typography.fontFamily,
			display: "block",
			alignItems: "center",
			minHeight: "unset",
			height: "20px",
			boxSizing: "border-box",
			fontSize: "14px",
			lineHeight: "20px",
			letterSpacing: "0.2px",
			overflow: "hidden",
			textOverflow: "ellipsis",
			whiteSpace: "nowrap",
			...a === "small" && { padding: "6px 44px 6px 12px" },
			"&.MuiInputBase-input": {
				padding: "0px 44px 8px 16px",
				fontSize: "14px",
				lineHeight: "20px",
				letterSpacing: "0.2px",
				minHeight: "unset",
				height: "20px",
				boxSizing: "border-box",
				...a === "small" && { padding: "0px 44px 6px 12px" }
			}
		},
		".MuiSelect-icon": {
			color: s.neutral.grey5,
			right: "16px",
			top: "calc(50% - 10px)",
			width: "20px",
			height: "20px"
		},
		".MuiInputBase-adornedEnd": { paddingRight: "20px" },
		input: {
			padding: "8px 16px",
			fontSize: "14px",
			lineHeight: "20px",
			letterSpacing: "0.2px",
			fontFamily: i.typography.fontFamily,
			boxSizing: "border-box"
		},
		".MuiOutlinedInput-notchedOutline": {
			border: "none",
			display: "none"
		}
	};
});
export { o as Select };
