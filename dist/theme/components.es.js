import { CurrentTheme as e } from "../styles/constants.es.js";
// src/theme/components.ts
var t = {
	padding: "8px",
	display: "flex",
	flexDirection: "column",
	gap: "4px",
	"& > *": { flexShrink: 0 }
}, n = (t) => t?.mode === e.Dark ? t?.neutral?.grey1 : t?.neutral?.white, r = (e) => ({
	backgroundColor: n(e),
	backgroundImage: "none",
	border: `1px solid ${e?.borders?.primary ?? "transparent"}`,
	borderRadius: "12px",
	boxShadow: e?.elevation?.selector
}), i = (e) => {
	let t = {
		backgroundColor: e?.primaryColors?.accentLight,
		color: e?.neutral?.primary
	};
	return {
		minHeight: "36px",
		padding: "8px",
		gap: "8px",
		borderRadius: "8px",
		fontSize: "14px",
		lineHeight: "20px",
		letterSpacing: "0.2px",
		color: e?.neutral?.grey5,
		"&:hover, &.Mui-focusVisible, &.Mui-focused": t,
		"&.Mui-selected, &.Mui-selected:hover, &.Mui-selected.Mui-focusVisible": t,
		"&[aria-selected=\"true\"], &[aria-selected=\"true\"].Mui-focused": t
	};
}, a = (e) => ({
	padding: "8px",
	fontSize: "12px",
	lineHeight: "16px",
	letterSpacing: "0.4px",
	color: e?.neutral?.grey5,
	backgroundColor: n(e)
}), o = (n) => ({
	MuiCssBaseline: { styleOverrides: {
		"html, body, #root": {
			height: "100%",
			backgroundColor: n?.mode === e.Dark ? n?.neutral?.black : n?.neutral?.grey1,
			color: n?.text?.primary,
			"& ::-webkit-scrollbar": { width: "4px" },
			"& ::-webkit-scrollbar-track": { backgroundColor: n?.mode === e.Dark ? n?.neutral?.grey1 : n?.neutral?.grey2 },
			"& ::-webkit-scrollbar-thumb": { backgroundColor: n?.text?.secondary },
			"& ::-webkit-scrollbar-thumb:hover": { backgroundColor: n?.text?.secondary }
		},
		body: {
			backgroundColor: n?.mode === e.Dark ? n?.neutral?.black : n?.neutral?.grey1,
			color: n?.text?.primary
		},
		a: { color: "inherit" }
	} },
	MuiButton: { styleOverrides: {
		root: {
			borderRadius: "8px",
			textTransform: "none",
			padding: "8px 16px",
			minHeight: "36px",
			boxShadow: "none",
			fontFamily: "\"Alliance No.2\", Arial, sans-serif",
			fontSize: "13px",
			lineHeight: "20px",
			fontWeight: 500,
			letterSpacing: "0.4px",
			"&:hover": { boxShadow: "none" }
		},
		containedPrimary: {
			color: n?.neutral?.white,
			backgroundColor: n?.primaryColors?.accent,
			"&:hover": { backgroundColor: n?.primaryColors?.accentHover },
			"&.Mui-disabled": {
				color: n?.text?.secondary,
				backgroundColor: n?.primaryColors?.accentLight
			}
		},
		outlined: {
			borderColor: n?.borders?.primary,
			color: n?.text?.primary,
			"&:hover": {
				borderColor: n?.primaryColors?.accent,
				backgroundColor: n?.primaryColors?.accentLight
			}
		},
		text: {
			color: n?.primaryColors?.accent,
			"&:hover": { backgroundColor: n?.primaryColors?.accentLight }
		}
	} },
	MuiSelect: { styleOverrides: { icon: {
		top: "calc(50% - 12px)",
		transition: "transform 200ms",
		color: n?.text?.secondary
	} } },
	MuiDialog: { styleOverrides: { paper: {
		borderRadius: "12px",
		backgroundImage: "none",
		minWidth: "544px",
		padding: "32px",
		backgroundColor: n?.mode === e.Dark ? n?.neutral?.grey1 : n?.neutral?.white,
		border: `1px solid ${n?.borders?.primary ?? "transparent"}`,
		boxShadow: `0 8px 32px ${n?.shadow ?? "rgba(0,0,0,0.2)"}`
	} } },
	MuiDialogTitle: { styleOverrides: { root: {
		fontSize: "24px",
		lineHeight: "29px",
		letterSpacing: "0.3px",
		padding: 0,
		marginBottom: "12px"
	} } },
	MuiDialogContent: { styleOverrides: { root: {
		fontFamily: "\"Alliance No.2\", Arial, sans-serif",
		fontSize: "14px",
		lineHeight: "20px",
		letterSpacing: "0.2px",
		maxWidth: "330px",
		textAlign: "center",
		padding: 0,
		marginBottom: "40px"
	} } },
	MuiDialogContentText: { styleOverrides: { root: {
		fontFamily: "\"Alliance No.2\", Arial, sans-serif",
		fontSize: "14px",
		lineHeight: "20px",
		letterSpacing: "0.2px"
	} } },
	MuiDialogActions: { styleOverrides: { root: {
		flexDirection: "column",
		padding: 0,
		gap: "16px",
		width: "75%"
	} } },
	MuiTooltip: { styleOverrides: {
		tooltip: {
			borderRadius: "8px",
			background: n?.mode === e.Dark ? n?.neutral?.grey1 : n?.neutral?.white,
			border: `1px solid ${n?.borders?.secondary ?? "transparent"}`,
			padding: "8px 16px",
			fontSize: "12px",
			lineHeight: "16px",
			fontWeight: 400,
			letterSpacing: "0.4px",
			color: n?.neutral?.grey5
		},
		arrow: {
			color: n?.mode === e.Dark ? n?.neutral?.grey1 : n?.neutral?.white,
			"&::before": {
				boxSizing: "border-box",
				border: `1px solid ${n?.borders?.secondary ?? "transparent"}`
			}
		}
	} },
	MuiDivider: { styleOverrides: { root: { borderColor: n?.borders?.primary } } },
	MuiSnackbarContent: { styleOverrides: {
		root: {
			background: n?.primaryColors?.accent,
			borderRadius: "12px",
			color: n?.neutral?.white,
			fontFamily: "\"Alliance No.2\", Arial, sans-serif",
			fontSize: "13px",
			lineHeight: "20px",
			padding: "6px 8px 6px 20px",
			width: "100%",
			minHeight: "48px"
		},
		message: { padding: 0 },
		action: { marginRight: 0 }
	} },
	MuiFormHelperText: { styleOverrides: { root: { "&.Mui-error": { color: n?.alerts?.alertText } } } },
	MuiMenu: { styleOverrides: {
		paper: r(n),
		list: t
	} },
	MuiMenuItem: { styleOverrides: { root: i(n) } },
	MuiListSubheader: { styleOverrides: { root: a(n) } },
	MuiAutocomplete: { styleOverrides: {
		paper: r(n),
		groupLabel: a(n),
		listbox: {
			...t,
			"& .MuiAutocomplete-option": i(n),
			"& .MuiAutocomplete-groupUl": {
				...t,
				padding: 0,
				"& .MuiAutocomplete-option": { paddingLeft: "8px" }
			}
		}
	} },
	MuiCard: { styleOverrides: { root: {
		backgroundColor: n?.mode === e.Dark ? n?.neutral?.grey1 : n?.neutral?.white,
		borderRadius: "12px",
		border: `1px solid ${n?.borders?.primary ?? "transparent"}`,
		boxShadow: "none",
		backgroundImage: "none"
	} } },
	MuiTableCell: { styleOverrides: {
		root: {
			borderColor: n?.borders?.primary,
			color: n?.text?.primary,
			fontSize: "14px",
			lineHeight: "20px",
			letterSpacing: "0.2px"
		},
		head: {
			color: n?.text?.secondary,
			fontSize: "12px",
			lineHeight: "16px",
			letterSpacing: "0.4px",
			fontWeight: 400,
			backgroundColor: n?.mode === e.Dark ? n?.neutral?.grey1 : n?.neutral?.white
		}
	} },
	MuiTableRow: { styleOverrides: { root: { "&:hover": { backgroundColor: n?.primaryColors?.accentLight } } } },
	MuiOutlinedInput: { styleOverrides: {
		root: {
			borderRadius: "8px",
			backgroundColor: n?.mode === e.Dark ? n?.neutral?.grey1 : n?.neutral?.white,
			"& .MuiOutlinedInput-notchedOutline": { borderColor: n?.borders?.primary },
			"&:hover .MuiOutlinedInput-notchedOutline": { borderColor: n?.primaryColors?.accent },
			"&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: n?.primaryColors?.accent }
		},
		input: { color: n?.text?.primary }
	} },
	MuiPaper: { styleOverrides: { root: {
		backgroundColor: n?.mode === e.Dark ? n?.neutral?.grey1 : n?.neutral?.white,
		backgroundImage: "none"
	} } }
});
export { o as createComponents };
