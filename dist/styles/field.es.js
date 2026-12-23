import { chirpPalette as e } from "../theme/palette.es.js";
// src/styles/field.ts
var t = 16, n = (e) => `${e ? 20 : t}px`, r = (t) => {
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
}, i = (t) => {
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
export { i as disabledField, r as fieldLabel, n as labelRoom };
