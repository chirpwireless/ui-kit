import { CurrentTheme as e } from "../../styles/constants.es.js";
import { chirpPalette as t } from "../../theme/palette.es.js";
import { calendarCell as n, chevronMask as r, focusRing as i } from "./calendar.es.js";
import { Stack as a, alpha as o, styled as s } from "@mui/material";
// src/components/RangePicker/RangePickerWrapper.tsx
var c = 28, l = 36, u = 12, d = 264, f = 16, p = 12, m = s(a)(({ theme: a }) => {
	let { neutral: s, borders: m, primaryColors: h } = t(a), { caption: g, body1: _ } = a.typography, { accent: v, accentLight: y } = h, b = n(a), x = i(a), S = {
		position: "absolute",
		inset: 0,
		borderRadius: "3px"
	};
	return {
		".rdrCalendarWrapper": {
			...g,
			color: s.grey5,
			background: "transparent",
			width: "min-content",
			minWidth: `${d}px`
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
			border: `1px solid ${m.primary}`,
			backgroundColor: b,
			boxShadow: "none"
		},
		".rdrDateDisplayItemActive": { borderColor: v },
		".rdrDateDisplayItem + .rdrDateDisplayItem": {
			margin: 0,
			"&::before": {
				content: "\"\"",
				position: "absolute",
				top: "50%",
				insetInlineStart: "-21px",
				width: `${p}px`,
				height: "1px",
				background: s.grey3
			}
		},
		".rdrDateInput": { width: "100%" },
		".rdrDateDisplayItem input": {
			..._,
			height: "34px",
			padding: "0 16px",
			border: "none",
			textAlign: "start",
			cursor: "pointer",
			width: "100%",
			backgroundColor: "transparent",
			color: s.primary
		},
		".rdrMonthAndYearWrapper": {
			alignItems: "center",
			height: `${l}px`,
			padding: 0,
			marginTop: "16px",
			marginBottom: `${u}px`
		},
		".rdrMonthAndYearPickers": {
			display: "none",
			justifyContent: "center",
			gap: "4px"
		},
		".rdrMonthPicker, .rdrYearPicker": {
			position: "relative",
			margin: 0,
			color: s.grey5,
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
			...g,
			appearance: "none",
			color: s.grey5,
			padding: "8px",
			paddingInlineEnd: "24px",
			border: 0,
			borderRadius: "8px",
			background: "transparent",
			cursor: "pointer",
			textAlign: "start",
			"&:focus-visible": x
		},
		".rdrMonthAndYearPickers select:hover": { background: y },
		".rdrNextPrevButton": {
			position: "relative",
			width: `${l}px`,
			height: `${l}px`,
			margin: 0,
			padding: 0,
			border: 0,
			borderRadius: "8px",
			background: b,
			color: s.primary,
			i: { display: "none" },
			"&::after": {
				content: "\"\"",
				position: "absolute",
				inset: 0,
				background: "currentColor"
			},
			"&:focus-visible": x
		},
		".rdrNextPrevButton:hover": { background: o(v, .2) },
		".rdrPprevButton::after": { mask: r("left") },
		".rdrNextButton::after": { mask: r("right") },
		".rdrNextPrevButton:dir(rtl)::after": { transform: "scaleX(-1)" },
		".rdrWeekDays": {
			padding: 0,
			marginBottom: "8px",
			".rdrWeekDay": {
				...g,
				color: s.grey5
			}
		},
		".rdrMonths.rdrMonthsHorizontal": { gap: `${f}px` },
		".rdrMonth": {
			width: `${d}px`,
			padding: 0,
			position: "relative",
			".rdrMonthName": {
				...g,
				position: "absolute",
				top: "-38px",
				left: `${l}px`,
				right: `${l}px`,
				padding: 0,
				color: s.grey5,
				textAlign: "center"
			}
		},
		".rdrDays": { gap: "2px" },
		".rdrDay": {
			position: "relative",
			boxSizing: "inherit",
			width: "calc((100% - 12px) / 7)",
			height: `${c}px`,
			font: "inherit",
			lineHeight: `${c}px`,
			cursor: "pointer",
			borderRadius: "3px",
			border: 0,
			background: b,
			".rdrDayNumber": {
				position: "relative",
				zIndex: 1
			},
			".rdrDayNumber span": { color: s.grey5 },
			"& :is(.rdrStartEdge, .rdrEndEdge, .rdrSelected) ~ .rdrDayNumber span": { color: s.white },
			"&.rdrDayHovered": { boxShadow: `inset 0 0 0 1px ${v}` },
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
			background: v
		},
		".rdrDayToday :is(.rdrStartEdge, .rdrEndEdge, .rdrSelected) ~ .rdrDayNumber span::after": { background: s.white },
		".rdrDayStartPreview, .rdrDayInPreview, .rdrDayEndPreview, .rdrInRange": {
			...S,
			pointerEvents: "none",
			background: y
		},
		".rdrStartEdge, .rdrEndEdge, .rdrSelected": {
			...S,
			background: v
		}
	};
}), h = s("input")(({ theme: r }) => {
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
export { h as MobileDateInput, m as RangePickerWrapper };
