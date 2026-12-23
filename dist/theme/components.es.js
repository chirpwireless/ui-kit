import { CurrentTheme as e } from "../styles/constants.es.js";
// src/theme/components.ts
var t = {
	padding: "8px",
	display: "flex",
	flexDirection: "column",
	gap: "4px"
}, n = (t) => ({
	backgroundColor: t?.mode === e.Dark ? t?.neutral?.grey1 : t?.neutral?.white,
	backgroundImage: "none",
	border: `1px solid ${t?.borders?.primary ?? "transparent"}`,
	borderRadius: "12px",
	boxShadow: t?.elevation?.selector
}), r = (e) => {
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
}, i = (e) => ({
	padding: "8px",
	fontSize: "12px",
	lineHeight: "16px",
	letterSpacing: "0.4px",
	color: e?.neutral?.grey5,
	backgroundColor: "transparent"
}), a = (a) => ({
	MuiCssBaseline: { styleOverrides: {
		"html, body, #root": {
			height: "100%",
			backgroundColor: a?.mode === e.Dark ? a?.neutral?.black : a?.neutral?.grey1,
			color: a?.text?.primary,
			"& ::-webkit-scrollbar": { width: "4px" },
			"& ::-webkit-scrollbar-track": { backgroundColor: a?.mode === e.Dark ? a?.neutral?.grey1 : a?.neutral?.grey2 },
			"& ::-webkit-scrollbar-thumb": { backgroundColor: a?.text?.secondary },
			"& ::-webkit-scrollbar-thumb:hover": { backgroundColor: a?.text?.secondary }
		},
		body: {
			backgroundColor: a?.mode === e.Dark ? a?.neutral?.black : a?.neutral?.grey1,
			color: a?.text?.primary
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
			color: a?.neutral?.white,
			backgroundColor: a?.primaryColors?.accent,
			"&:hover": { backgroundColor: a?.primaryColors?.accentHover },
			"&.Mui-disabled": {
				color: a?.text?.secondary,
				backgroundColor: a?.primaryColors?.accentLight
			}
		},
		outlined: {
			borderColor: a?.borders?.primary,
			color: a?.text?.primary,
			"&:hover": {
				borderColor: a?.primaryColors?.accent,
				backgroundColor: a?.primaryColors?.accentLight
			}
		},
		text: {
			color: a?.primaryColors?.accent,
			"&:hover": { backgroundColor: a?.primaryColors?.accentLight }
		}
	} },
	MuiSelect: { styleOverrides: { icon: {
		top: "calc(50% - 12px)",
		transition: "transform 200ms",
		color: a?.text?.secondary
	} } },
	MuiDialog: { styleOverrides: { paper: {
		borderRadius: "12px",
		backgroundImage: "none",
		minWidth: "544px",
		padding: "32px",
		backgroundColor: a?.mode === e.Dark ? a?.neutral?.grey1 : a?.neutral?.white,
		border: `1px solid ${a?.borders?.primary ?? "transparent"}`,
		boxShadow: `0 8px 32px ${a?.shadow ?? "rgba(0,0,0,0.2)"}`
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
			background: a?.mode === e.Dark ? a?.neutral?.grey1 : a?.neutral?.white,
			border: `1px solid ${a?.borders?.primary ?? "transparent"}`,
			padding: "8px 16px",
			fontSize: "14px",
			lineHeight: "20px",
			color: a?.text?.primary
		},
		arrow: { color: a?.mode === e.Dark ? a?.neutral?.grey1 : a?.neutral?.white }
	} },
	MuiDivider: { styleOverrides: { root: { borderColor: a?.borders?.primary } } },
	MuiSnackbarContent: { styleOverrides: {
		root: {
			background: a?.primaryColors?.accent,
			borderRadius: "12px",
			color: a?.neutral?.white,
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
	MuiFormHelperText: { styleOverrides: { root: { "&.Mui-error": { color: a?.alerts?.alertText } } } },
	MuiMenu: { styleOverrides: {
		paper: n(a),
		list: t
	} },
	MuiMenuItem: { styleOverrides: { root: r(a) } },
	MuiListSubheader: { styleOverrides: { root: i(a) } },
	MuiAutocomplete: { styleOverrides: {
		paper: n(a),
		listbox: {
			...t,
			"& .MuiAutocomplete-option": r(a),
			"& .MuiAutocomplete-groupUl": {
				...t,
				padding: 0,
				"& .MuiAutocomplete-option": { paddingLeft: "8px" }
			}
		}
	} },
	MuiCard: { styleOverrides: { root: {
		backgroundColor: a?.mode === e.Dark ? a?.neutral?.grey1 : a?.neutral?.white,
		borderRadius: "12px",
		border: `1px solid ${a?.borders?.primary ?? "transparent"}`,
		boxShadow: "none",
		backgroundImage: "none"
	} } },
	MuiTableCell: { styleOverrides: {
		root: {
			borderColor: a?.borders?.primary,
			color: a?.text?.primary,
			fontSize: "14px",
			lineHeight: "20px",
			letterSpacing: "0.2px"
		},
		head: {
			color: a?.text?.secondary,
			fontSize: "12px",
			lineHeight: "16px",
			letterSpacing: "0.4px",
			fontWeight: 400,
			backgroundColor: a?.mode === e.Dark ? a?.neutral?.grey1 : a?.neutral?.white
		}
	} },
	MuiTableRow: { styleOverrides: { root: { "&:hover": { backgroundColor: a?.primaryColors?.accentLight } } } },
	MuiOutlinedInput: { styleOverrides: {
		root: {
			borderRadius: "8px",
			backgroundColor: a?.mode === e.Dark ? a?.neutral?.grey1 : a?.neutral?.white,
			"& .MuiOutlinedInput-notchedOutline": { borderColor: a?.borders?.primary },
			"&:hover .MuiOutlinedInput-notchedOutline": { borderColor: a?.primaryColors?.accent },
			"&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: a?.primaryColors?.accent }
		},
		input: { color: a?.text?.primary }
	} },
	MuiPaper: { styleOverrides: { root: {
		backgroundColor: a?.mode === e.Dark ? a?.neutral?.grey1 : a?.neutral?.white,
		backgroundImage: "none"
	} } }
});
export { a as createComponents };
