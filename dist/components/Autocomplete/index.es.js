import { chirpPalette as e } from "../../theme/palette.es.js";
import { SelectIcon as t } from "../../icons/SelectIcon/index.es.js";
import { Autocomplete as n, styled as r } from "@mui/material";
import { jsx as i } from "react/jsx-runtime";
// src/components/Autocomplete/index.tsx
var a = r(n)(({ theme: t }) => ({
	borderRadius: "8px",
	border: "none",
	fontFamily: t?.typography.fontFamily,
	".MuiInputBase-root": {
		height: "36px",
		minHeight: "36px",
		padding: 0,
		"&.MuiOutlinedInput-root.MuiAutocomplete-inputRoot": { paddingRight: "65px" },
		"input.MuiInputBase-input": { padding: "8px 16px" },
		".MuiAutocomplete-endAdornment": {
			minHeight: "36px",
			right: "16px",
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			gap: "4px",
			button: {
				height: "20px",
				width: "20px",
				padding: 0
			}
		},
		".MuiAutocomplete-clearIndicator": {
			marginTop: 0,
			".MuiSvgIcon-root": {
				width: "18px",
				height: "18px"
			}
		},
		".MuiAutocomplete-popupIndicator": {
			marginTop: 0,
			marginRight: 0,
			color: e(t).neutral.grey5,
			".MuiSvgIcon-root": {
				width: "18px",
				height: "18px"
			}
		}
	}
})), o = (e) => /* @__PURE__ */ i(a, {
	...e,
	popupIcon: e.popupIcon ?? /* @__PURE__ */ i(t, {})
});
export { o as Autocomplete };
