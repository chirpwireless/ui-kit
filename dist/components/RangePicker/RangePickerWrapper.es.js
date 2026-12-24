import { CurrentTheme as e } from "../../styles/constants.es.js";
import { chirpPalette as t } from "../../theme/palette.es.js";
import { calendarCell as n, chevronMask as r, focusRing as i } from "./calendar.es.js";
import { Stack as a, styled as o } from "@mui/material";
// src/components/RangePicker/RangePickerWrapper.tsx
var s = 28, c = 36, l = 12, u = 264, d = 16, f = 12, p = o(a)(({ theme: a }) => {
	let { neutral: o, borders: p, primaryColors: m } = t(a), { caption: h, body1: g } = a.typography, { accent: _, accentLight: v, accentLightHover: y } = m, b = n(a), x = i(a), S = {
		position: "absolute",
		inset: 0,
		borderRadius: "3px"
	};
	return {
		".rdrCalendarWrapper": {
			...h,
			color: o.grey5,
			background: "transparent",
			width: "min-content",
			minWidth: `${u}px`
		},
		".rdrDateDisplayWrapper, .rdrDateRangeWrapper": { background: "transparent" },
		".rdrDateDisplay": {
			margin: 0,
			display: "flex",
			gap: "28px"
		},
		".rdrDateDisplayItem": {
			position: "relative",
			flex: 1,
			minWidth: 0,
			borderRadius: "8px",
			border: `1px solid ${p.primary}`,
			backgroundColor: b,
			boxShadow: "none"
		},
		".rdrDateDisplayItemActive": { borderColor: _ },
		".rdrDateDisplayItem + .rdrDateDisplayItem": {
			margin: 0,
			"&::before": {
				content: "\"\"",
				position: "absolute",
				top: "50%",
				insetInlineStart: "-21px",
				width: `${f}px`,
				height: "1px",
				background: o.grey3
			}
		},
		".rdrDateInput": { width: "100%" },
		".rdrDateDisplayItem input": {
			...g,
			height: "34px",
			padding: "0 16px",
			border: "none",
			textAlign: "start",
			cursor: "pointer",
			width: "100%",
			backgroundColor: "transparent",
			color: o.primary
		},
		".rdrMonthAndYearWrapper": {
			alignItems: "center",
			height: `${c}px`,
			padding: 0,
			marginTop: "16px",
			marginBottom: `${l}px`
		},
		".rdrMonthAndYearPickers": {
			display: "none",
			justifyContent: "center",
			gap: "4px"
		},
		".rdrMonthPicker, .rdrYearPicker": {
			position: "relative",
			margin: 0,
			color: o.grey5,
			"&::after": {
				content: "\"\"",
				position: "absolute",
				insetBlock: 0,
				insetInlineEnd: "2px",
				width: "20px",
				background: "currentColor",
				mask: r("down"),
				pointerEvents: "none"
			}
		},
		".rdrMonthAndYearPickers select": {
			...h,
			appearance: "none",
			color: o.grey5,
			padding: "8px",
			paddingInlineEnd: "24px",
			border: 0,
			borderRadius: "8px",
			background: "transparent",
			cursor: "pointer",
			textAlign: "start",
			"&:focus-visible": x
		},
		".rdrMonthAndYearPickers select:hover": { background: v },
		".rdrNextPrevButton": {
			position: "relative",
			width: `${c}px`,
			height: `${c}px`,
			margin: 0,
			padding: 0,
			border: 0,
			borderRadius: "8px",
			background: b,
			color: o.primary,
			i: { display: "none" },
			"&::after": {
				content: "\"\"",
				position: "absolute",
				inset: 0,
				background: "currentColor"
			},
			"&:focus-visible": x
		},
		".rdrNextPrevButton:hover": { background: y },
		".rdrPprevButton::after": { mask: r("left") },
		".rdrNextButton::after": { mask: r("right") },
		".rdrNextPrevButton:dir(rtl)::after": { transform: "scaleX(-1)" },
		".rdrWeekDays": {
			padding: 0,
			marginBottom: "8px",
			".rdrWeekDay": {
				...h,
				color: o.grey5
			}
		},
		".rdrMonths.rdrMonthsHorizontal": { gap: `${d}px` },
		".rdrMonth": {
			width: `${u}px`,
			padding: 0,
			position: "relative",
			".rdrMonthName": {
				...h,
				position: "absolute",
				top: "-38px",
				left: `${c}px`,
				right: `${c}px`,
				padding: 0,
				color: o.grey5,
				textAlign: "center"
			}
		},
		".rdrDays": { gap: "2px" },
		".rdrDay": {
			position: "relative",
			boxSizing: "inherit",
			width: "calc((100% - 12px) / 7)",
			height: `${s}px`,
			font: "inherit",
			lineHeight: `${s}px`,
			cursor: "pointer",
			borderRadius: "3px",
			border: 0,
			background: b,
			".rdrDayNumber": {
				position: "relative",
				zIndex: 1
			},
			".rdrDayNumber span": { color: o.grey5 },
			"& :is(.rdrStartEdge, .rdrEndEdge, .rdrSelected) ~ .rdrDayNumber span": { color: o.white },
			"&.rdrDayHovered": { boxShadow: `inset 0 0 0 1px ${_}` },
			"&:focus-visible": x,
			...a.palette.mode === e.Light && { "&:has(.rdrInRange, .rdrDayStartPreview, .rdrDayInPreview, .rdrDayEndPreview)": { background: "transparent" } },
			"&.rdrDayDisabled": {
				cursor: "not-allowed",
				opacity: .3
			},
			"&.rdrDayPassive": { visibility: "hidden" }
		},
		".rdrDayToday .rdrDayNumber span::after": {
			content: "\"\"",
			position: "absolute",
			left: "50%",
			bottom: "4px",
			width: "12px",
			height: "1px",
			transform: "translateX(-50%)",
			background: _
		},
		".rdrDayToday :is(.rdrStartEdge, .rdrEndEdge, .rdrSelected) ~ .rdrDayNumber span::after": { background: o.white },
		".rdrDayStartPreview, .rdrDayInPreview, .rdrDayEndPreview, .rdrInRange": {
			...S,
			pointerEvents: "none",
			background: v
		},
		".rdrStartEdge, .rdrEndEdge, .rdrSelected": {
			...S,
			background: _
		}
	};
}), m = o("input")(({ theme: r }) => {
	let { neutral: i, borders: a, primaryColors: o } = t(r);
	return {
		...r.typography.body1,
		boxSizing: "border-box",
		padding: "7px 16px",
		cursor: "pointer",
		height: "36px",
		border: `1px solid ${a.primary}`,
		borderRadius: "8px",
		backgroundColor: n(r),
		width: "100%",
		color: i.primary,
		"&:focus": {
			outline: "none",
			borderColor: o.accent
		},
		"&::-webkit-calendar-picker-indicator": { filter: r.palette.mode === e.Dark ? "invert(0.7)" : "none" }
	};
});
export { m as MobileDateInput, p as RangePickerWrapper };
