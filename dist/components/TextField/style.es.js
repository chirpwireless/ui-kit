import { CurrentTheme as e } from "../../styles/constants.es.js";
import { chirpPalette as t } from "../../theme/palette.es.js";
import { disabledField as n, fieldLabel as r, labelRoom as i } from "../../styles/field.es.js";
import { TextField as a, styled as o } from "@mui/material";
// src/components/TextField/style.ts
var s = o(a)(({ theme: a, label: o }) => {
	let s = t(a), c = i(!!o);
	return {
		borderRadius: "8px",
		border: "none",
		fontFamily: a?.typography.fontFamily,
		marginTop: c,
		"& .MuiInputBase-root": {
			backgroundColor: a.palette.mode === e.Dark ? s.neutral.grey1 : s.neutral.white,
			height: "36px",
			minHeight: "36px",
			boxSizing: "border-box",
			border: `1px solid ${s.borders.primary}`,
			borderRadius: "8px",
			"&.MuiInputBase-sizeSmall": {
				height: "32px",
				minHeight: "32px"
			},
			"&:hover": { borderColor: s.primaryColors.accent },
			"&.Mui-focused": { borderColor: s.primaryColors.accent },
			"&.Mui-error": {
				border: `1px solid ${s.alerts.alert}`,
				borderRadius: "8px"
			},
			"&.Mui-disabled": n(a)
		},
		"& .MuiInputBase-root.MuiInputBase-multiline": {
			height: "auto",
			minHeight: "unset",
			paddingInline: "16px"
		},
		".MuiFormControl-root.MuiTextField-root": { borderRadius: "8px" },
		".MuiSelect-select": {
			paddingTop: "12px",
			paddingLeft: "16px",
			paddingBottom: "10px",
			fontFamily: a?.typography.fontFamily,
			"&.MuiInputBase-input": {
				paddingTop: "12px",
				paddingLeft: "16px",
				paddingBottom: "10px"
			}
		},
		".MuiSelect-icon": { right: "16px" },
		".MuiInputBase-adornedEnd": { paddingRight: "20px" },
		".MuiAutocomplete-clearIndicator": { marginTop: "8px" },
		"input:-webkit-autofill": {
			borderTopLeftRadius: "8px",
			borderBottomLeftRadius: "8px",
			border: "none",
			borderRadius: "8px",
			boxShadow: `0 0 0 100px ${a.palette.mode === e.Dark ? s.neutral.grey1 : s.neutral.white} inset!important`,
			transitionDelay: "9999s",
			transitionProperty: "background-color, color"
		},
		input: {
			padding: "8px 16px",
			fontSize: "14px",
			lineHeight: "20px",
			fontFamily: a?.typography.fontFamily,
			color: s.neutral.primary,
			backgroundColor: "transparent"
		},
		fieldset: {
			border: "none",
			top: 0
		},
		legend: {
			fontFamily: a?.typography.fontFamily,
			backgroundColor: "transparent",
			span: { padding: 0 }
		},
		label: {
			...r(a),
			top: `-${c}`
		},
		"& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button": { display: "none" },
		"& input[type=number]": { MozAppearance: "textfield" }
	};
});
export { s as TextField };
