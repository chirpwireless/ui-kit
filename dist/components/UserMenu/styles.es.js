import { CurrentTheme as e } from "../../styles/constants.es.js";
import { chirpPalette as t } from "../../theme/palette.es.js";
import { IconButton as n, Menu as r, MenuItem as i, Stack as a, Typography as o, styled as s } from "@mui/material";
// src/components/UserMenu/styles.ts
var c = 340, l = s(a)(({ theme: e }) => ({
	flexDirection: "row",
	alignItems: "center",
	justifyContent: "space-between",
	padding: 0,
	gap: 8,
	[e.breakpoints.down("lg")]: { marginTop: 24 }
})), u = (e) => ({
	typography: "caption",
	width: e,
	height: e,
	flexShrink: 0,
	color: "neutral.grey5",
	backgroundColor: "transparent",
	border: "1px solid",
	borderColor: "borders.secondary"
}), d = {
	maxWidth: "100%",
	overflow: "hidden",
	textOverflow: "ellipsis",
	whiteSpace: "nowrap"
}, f = s(o)(({ theme: e }) => ({
	...e.typography.caption,
	...d,
	color: t(e).neutral.primary
})), p = s(o)(({ theme: e }) => ({
	...e.typography.overline,
	...d,
	color: t(e).neutral.grey5
})), m = s(n)(({ theme: e }) => ({
	color: t(e).neutral.primary,
	flexShrink: 0,
	transition: "all 0.25s",
	padding: 0,
	overflow: "hidden",
	justifyContent: "flex-start",
	borderRadius: 0,
	textAlign: "left",
	whiteSpace: "normal",
	wordBreak: "break-all",
	"&:hover": { background: "none" },
	"&.notifications": {
		whiteSpace: "nowrap",
		padding: 0
	}
})), h = s(a)({
	alignItems: "center",
	justifyContent: "center",
	position: "relative",
	height: 32,
	minWidth: 32
}), g = s(r)(({ theme: e }) => ({
	padding: 0,
	"& .MuiDivider-root": { margin: "4px 0" },
	"& .MuiPaper-root": {
		width: "max-content",
		maxWidth: c,
		minWidth: 250,
		left: "0 !important",
		right: "auto !important",
		marginTop: 8,
		[e.breakpoints.down("md")]: {
			width: "100% !important",
			maxWidth: "100% !important",
			minWidth: "100% !important",
			left: "0 !important",
			right: "0 !important",
			position: "fixed"
		}
	}
})), _ = s(i, { shouldForwardProp: (e) => e !== "isCurrent" && e !== "hasAvatar" })(({ theme: n, isCurrent: r, hasAvatar: i }) => {
	let { neutral: a } = t(n), o = {
		color: a.primary,
		backgroundColor: n.palette.mode === e.Dark ? a.grey2 : a.grey1
	};
	return {
		...n.typography.paragraphSecondary,
		gap: 0,
		padding: i ? "4px 8px" : 8,
		color: a.grey5,
		maxWidth: "100%",
		whiteSpace: "normal",
		overflowWrap: "anywhere",
		[n.breakpoints.up("xs")]: { minHeight: 36 },
		...r && o,
		"&:hover, &.Mui-focusVisible": o
	};
}), v = s(_)({ "&:hover:not(.Mui-focusVisible)": { backgroundColor: "transparent" } }), y = s("li")(({ theme: e }) => ({
	...e.typography.paragraphSecondary,
	padding: 8,
	color: t(e).neutral.grey5
})), b = s(o)({
	font: "inherit",
	letterSpacing: "inherit",
	color: "inherit"
}), x = s(a)({
	cursor: "pointer",
	flexDirection: "row",
	alignItems: "center",
	gap: 8,
	width: "100%",
	minWidth: 0
});
export { h as AlertsIcon, l as AvatarContainer, m as IconButton, b as ItemText, g as Menu, v as MenuHeader, _ as MenuItem, y as MenuLabel, f as Name, p as Subtitle, x as UserMenuWrap, u as avatarSx };
