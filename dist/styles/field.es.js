import { chirpPalette as e } from "../theme/palette.es.js";
// src/styles/field.ts
var t = "20px", n = (t) => {
	let { neutral: n, alerts: r } = e(t);
	return {
		...t.typography.caption,
		left: 0,
		maxWidth: "100%",
		padding: 0,
		backgroundColor: "transparent",
		color: n.grey5,
		transform: "none",
		"&.Mui-focused, &.Mui-disabled": { color: n.grey5 },
		"&.Mui-error": { color: r.alertText }
	};
}, r = (t) => {
	let { neutral: n, borders: r } = e(t);
	return {
		backgroundColor: n.grey2,
		borderColor: r.primary,
		"& .MuiInputBase-input.Mui-disabled": {
			color: n.grey4,
			WebkitTextFillColor: n.grey4
		},
		"& .MuiSelect-icon, & .MuiAutocomplete-popupIndicator": { color: n.grey4 }
	};
};
export { t as FIELD_LABEL_ROOM, r as disabledField, n as fieldLabel };
