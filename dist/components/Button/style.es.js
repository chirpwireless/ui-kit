import { CurrentTheme as e } from "../../styles/constants.es.js";
import { chirpPalette as t } from "../../theme/palette.es.js";
import { capitalsLift as n } from "../../styles/capitals.es.js";
import { ButtonBase as r, styled as i } from "@mui/material";
// src/components/Button/style.ts
var a = i("span")(({ theme: e }) => ({
	position: "relative",
	top: `${n(e)}px`
})), o = [
	"fullWidth",
	"size",
	"variant",
	"hasIcon"
], s = i(r, { shouldForwardProp: (e) => !o.includes(String(e)) })(({ fullWidth: n, theme: r, size: i, variant: a, hasIcon: o }) => ({
	boxSizing: "border-box",
	borderRadius: "8px",
	display: "flex",
	justifyContent: "center",
	flexDirection: "row",
	alignItems: "center",
	cursor: "pointer",
	fontFamily: r.typography.button.fontFamily,
	fontStyle: "normal",
	fontWeight: 500,
	fontSize: "13px",
	lineHeight: "20px",
	letterSpacing: "0.4px",
	transition: "all 0.125s",
	gap: "4px",
	whiteSpace: "nowrap",
	width: n ? "100%" : "",
	"&:disabled": { opacity: .3 },
	"&:focus-visible": {
		outline: `2px solid ${t(r).primaryColors.accentHover}`,
		outlineOffset: a === "sidebar" ? "-2px" : "2px"
	},
	...i === "big" && {
		padding: o ? "14px 24px 14px 20px" : "14px 24px",
		minHeight: "48px",
		height: "48px"
	},
	...i === "medium" && {
		padding: o ? "8px 20px 8px 16px" : "8px 16px",
		minHeight: "36px",
		height: "36px"
	},
	...i === "small" && {
		padding: o ? "4px 16px 4px 12px" : "4px 12px",
		minHeight: "28px",
		height: "28px"
	},
	...a === "primary" && {
		background: t(r).primaryColors.accent,
		color: r.palette.secondary.main,
		border: `1px solid ${t(r).primaryColors.accent}`,
		"&:hover, &:active": {
			background: t(r).primaryColors.accentHover,
			borderColor: t(r).primaryColors.accentHover
		}
	},
	...a === "secondary" && {
		background: t(r).primaryColors.accentLight,
		color: t(r).primaryColors.accent,
		"&:hover, &:active": {
			background: t(r).additionalColors.buttonSecondaryHv,
			color: t(r).primaryColors.accentHover
		}
	},
	...a === "sidebar" && {
		background: "transparent",
		color: t(r).neutral.primary,
		border: "1px solid transparent",
		"&:hover, &:active": { background: t(r).primaryColors.accentLight2 }
	},
	...a === "tertiary" && {
		background: r.palette.mode === e.Dark ? t(r).neutral.grey1 : t(r).neutral.white,
		color: t(r).neutral.primary,
		border: `1px solid ${t(r).borders.primary}`,
		"&:hover, &:active": {
			background: t(r).primaryColors.accentLightHover,
			color: t(r).primaryColors.accentHover,
			borderColor: "transparent"
		}
	},
	...a === "icon" && {
		background: r.palette.mode === e.Dark ? t(r).neutral.black : t(r).neutral.white,
		color: t(r).neutral.primary,
		border: "none",
		...i === "small" && {
			padding: "5px",
			minWidth: n ? "100%" : "28px",
			width: n ? "100%" : "28px",
			height: "28px"
		},
		...i === "medium" && {
			padding: "9px",
			minWidth: n ? "100%" : "36px",
			width: n ? "100%" : "36px",
			height: "36px"
		},
		...i === "big" && {
			padding: "15px",
			minWidth: n ? "100%" : "48px",
			width: n ? "100%" : "48px",
			height: "48px"
		},
		"&:hover, &:active": {
			background: t(r).primaryColors.accentLightHover,
			color: t(r).primaryColors.accentHover
		}
	},
	...a === "danger" && {
		background: t(r).alerts.alertLight,
		color: t(r).alerts.alertText,
		"&:hover, &:active": { background: t(r).alerts.alertLightHover }
	},
	...a === "dangerFilled" && {
		background: t(r).alerts.alertFill,
		color: r.palette.secondary.main,
		"&:hover, &:active": { background: t(r).alerts.alertFillHover }
	},
	...a === "text" && {
		padding: 0,
		minHeight: "20px",
		height: "20px",
		borderRadius: 0,
		color: t(r).primaryColors.accent,
		"&:hover, &:active": {
			color: t(r).primaryColors.accentHover,
			textDecoration: "underline"
		}
	},
	...a === "outlined" && {
		background: "transparent",
		color: t(r).primaryColors.accent,
		border: `1px solid ${t(r).primaryColors.accent}`,
		"&:hover, &:active": {
			background: t(r).primaryColors.accentLight2,
			color: t(r).primaryColors.accentHover,
			borderColor: t(r).primaryColors.accentHover
		}
	},
	...a === "grouped" && {
		background: t(r).primaryColors.accent,
		color: r.palette.secondary.main,
		border: `1px solid ${t(r).primaryColors.accent}`,
		"&:hover, &:active": { background: t(r).primaryColors.accentHover }
	}
}));
export { s as Button, a as Label };
