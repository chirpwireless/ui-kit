import { CurrentTheme as e } from "../../styles/constants.es.js";
import { chirpPalette as t } from "../../theme/palette.es.js";
import { IconButton as n, Menu as r, MenuItem as i, Stack as a, Typography as o, styled as s } from "@mui/material";
// src/components/UserMenu/styles.ts
var c = 340, l = s("div")(({ theme: e }) => ({ [e.breakpoints.up("lg")]: { "* + &": { marginTop: 24 } } })), u = s(a)(({ theme: e }) => ({
	flexDirection: "row",
	alignItems: "center",
	justifyContent: "space-between",
	padding: 0,
	gap: 8,
	[e.breakpoints.down("lg")]: { marginTop: 24 }
})), d = (e) => ({
	typography: "caption",
	width: e,
	height: e,
	flexShrink: 0,
	color: "neutral.grey5",
	backgroundColor: "transparent",
	border: "1px solid",
	borderColor: "borders.secondary"
}), f = {
	maxWidth: "100%",
	overflow: "hidden",
	textOverflow: "ellipsis",
	whiteSpace: "nowrap"
}, p = s(o)(({ theme: e }) => ({
	...e.typography.caption,
	...f,
	color: t(e).neutral.primary
})), m = s(o)(({ theme: e }) => ({
	...e.typography.overline,
	...f,
	color: t(e).neutral.grey5
})), h = s(n)(({ theme: e }) => ({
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
	"&.person": {
		flexShrink: 1,
		minWidth: 0,
		maxWidth: "calc(100% - 70px)"
	},
	"&.notifications": {
		whiteSpace: "nowrap",
		padding: 0
	}
})), g = s(a)({
	alignItems: "center",
	justifyContent: "center",
	position: "relative",
	height: 32,
	minWidth: 32
}), _ = s(r)(({ theme: e }) => ({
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
})), v = s(i, { shouldForwardProp: (e) => e !== "isCurrent" && e !== "hasAvatar" })(({ theme: n, isCurrent: r, hasAvatar: i }) => {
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
}), y = s(v)({ "&:hover:not(.Mui-focusVisible)": { backgroundColor: "transparent" } }), b = s("li")(({ theme: e }) => ({
	...e.typography.paragraphSecondary,
	padding: 8,
	color: t(e).neutral.grey5
})), x = s(o)({
	font: "inherit",
	letterSpacing: "inherit",
	color: "inherit"
}), S = s(a)({
	cursor: "pointer",
	flexDirection: "row",
	alignItems: "center",
	gap: 8,
	width: "100%",
	minWidth: 0
});
export { g as AlertsIcon, u as AvatarContainer, h as IconButton, x as ItemText, _ as Menu, y as MenuHeader, v as MenuItem, b as MenuLabel, p as Name, l as Root, m as Subtitle, S as UserMenuWrap, d as avatarSx };
