import { CurrentTheme as e } from "../../styles/constants.es.js";
import { chirpPalette as t } from "../../theme/palette.es.js";
import { FIELD_LABEL_ROOM as n, fieldLabel as r } from "../../styles/field.es.js";
import { styled as i } from "@mui/material";
import { MuiTelInput as a } from "mui-tel-input";
// src/components/PhoneField/styles.ts
var o = i(a)(({ theme: i }) => {
	let a = t(i);
	return {
		backgroundColor: i.palette.mode === e.Dark ? a.neutral.grey1 : a.neutral.white,
		borderRadius: "8px",
		border: "none",
		fontFamily: i?.typography.fontFamily,
		marginTop: n,
		"& svg": { height: "20px" },
		"& .MuiInputBase-root": {
			height: "auto",
			"&.MuiInput-root": {
				marginTop: "0",
				"&:before, &:after": {
					display: "none",
					borderBottom: "none"
				}
			}
		},
		".MuiFormLabel-root": { "&.Mui-focused": {} },
		".MuiFormControl-root.MuiTextField-root": { borderRadius: "8px" },
		".MuiSelect-select": {
			paddingTop: "12px",
			paddingLeft: "16px",
			paddingBottom: "10px",
			fontFamily: i?.typography.fontFamily,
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
			boxShadow: `0 0 0 100px ${i.palette.mode === e.Dark ? a.neutral.grey1 : a.neutral.white} inset!important`,
			transitionDelay: "9999s",
			transitionProperty: "background-color, color"
		},
		input: {
			padding: "12px 16px 10px 16px",
			fontSize: "14px",
			lineHeight: "20px",
			fontFamily: i?.typography.fontFamily,
			color: a.neutral.primary
		},
		fieldset: {
			border: "none",
			top: 0
		},
		legend: {
			fontFamily: i?.typography.fontFamily,
			backgroundColor: "transparent",
			span: { padding: 0 }
		},
		label: {
			...r(i),
			top: `-${n}`
		}
	};
});
export { o as PhoneField };
