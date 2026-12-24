import { CurrentTheme as e } from "../../styles/constants.es.js";
import { chirpPalette as t } from "../../theme/palette.es.js";
import { capitalsLift as n } from "../../styles/capitals.es.js";
import { TextField as r, styled as i } from "@mui/material";
// src/components/SearchInput/style.ts
var a = i(r)(({ theme: r, size: i }) => {
	let a = t(r), o = n(r);
	return {
		width: "400px",
		"&.MuiTextField-root": { padding: 0 },
		"& .MuiOutlinedInput-root": {
			height: i === "small" ? "32px" : "36px",
			minHeight: i === "small" ? "32px" : "36px",
			boxSizing: "border-box",
			paddingLeft: "12px",
			borderRadius: "8px",
			backgroundColor: r.palette.mode === e.Dark ? a.neutral.grey1 : a.neutral.white,
			"& fieldset": {
				borderColor: a.borders.primary,
				top: 0,
				"& legend": { display: "none" }
			},
			"&:hover fieldset": { borderColor: a.primaryColors.accent },
			"&.Mui-focused fieldset": {
				borderColor: a.primaryColors.accent,
				borderWidth: "1px"
			},
			"&.Mui-error fieldset": { borderColor: a.alerts.alert }
		},
		"& .MuiOutlinedInput-input": {
			fontSize: "14px",
			padding: `${7 + o}px 8px ${7 - o}px 0`,
			color: a.neutral.primary,
			"&::placeholder": {
				color: a.neutral.grey5,
				opacity: 1
			}
		},
		"& .MuiInputAdornment-root": {
			marginRight: "8px",
			color: a.neutral.grey5
		},
		"& .MuiFormHelperText-root": {
			...r.typography.caption,
			color: a.alerts.alertText,
			marginInline: 0
		}
	};
});
export { a as Search };
