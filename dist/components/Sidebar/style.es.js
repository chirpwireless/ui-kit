import { CurrentTheme as e } from "../../styles/constants.es.js";
import { chirpPalette as t } from "../../theme/palette.es.js";
import { Box as n, Drawer as r, List as i, ListItem as a, Stack as o, Typography as s, alpha as c, drawerClasses as l, styled as u } from "@mui/material";
// src/components/Sidebar/style.ts
var d = 32, f = (n, r) => ({
	transition: n.transitions.create("width", {
		easing: n.transitions.easing.sharp,
		duration: n.transitions.duration.enteringScreen
	}),
	background: n.palette.mode === e.Dark ? t(n).neutral.black : t(n).neutral.white,
	borderRight: `1px solid ${n.palette.borders.primary}`,
	border: "none",
	overflow: "visible",
	marginTop: 0,
	zIndex: 1e3,
	position: "fixed",
	width: r ? 44 : 250,
	[n.breakpoints.between("md", "lg")]: {
		width: "100%",
		height: "100%"
	},
	[n.breakpoints.down("md")]: {
		width: "100%",
		height: "100%"
	}
}), p = (n) => ({
	transition: n.transitions.create("width", {
		easing: n.transitions.easing.sharp,
		duration: n.transitions.duration.leavingScreen
	}),
	overflow: "hidden",
	width: 0,
	background: n.palette.mode === e.Dark ? t(n).neutral.black : t(n).neutral.white,
	zIndex: 2e3,
	[n.breakpoints.up("lg")]: {
		overflow: "visible",
		position: "fixed",
		width: 69,
		zIndex: 100
	}
}), m = u(r, { shouldForwardProp: (e) => e !== "isCollapsed" })(({ theme: e, open: t, isCollapsed: n }) => ({
	display: "flex",
	flexDirection: "column",
	width: n ? 44 : 250,
	flexShrink: 0,
	whiteSpace: "nowrap",
	position: "absolute",
	boxSizing: "border-box",
	[`.${l.paper}`]: { padding: 0 },
	[e.breakpoints.up("lg")]: { [`.${l.paper}`]: { padding: "16px 0" } },
	...t && {
		...f(e, n),
		[`& .${l.paper}`]: { ...f(e, n) }
	},
	...!t && {
		...p(e),
		[`& .${l.paper}`]: { ...p(e) }
	}
})), h = u(n)({
	display: "flex",
	alignItems: "center",
	overflow: "hidden",
	padding: 0,
	height: d
}), g = u("div")({
	display: "inline-flex",
	minWidth: 145,
	overflow: "hidden",
	position: "relative",
	textDecoration: "none",
	padding: "0 12px"
}), _ = u(o)(({ theme: e }) => ({
	height: d,
	width: "100%",
	flexDirection: "row",
	alignItems: "center",
	justifyContent: "center",
	color: t(e).neutral.primary
})), v = u(n, { shouldForwardProp: (e) => e !== "isCollapsed" })(({ theme: e, isCollapsed: n }) => ({
	display: "flex",
	alignItems: "center",
	height: d,
	padding: n ? 0 : "0 8px",
	color: t(e).neutral.grey5
})), y = u(n, { shouldForwardProp: (e) => e !== "isActive" })(({ isActive: n, theme: r }) => {
	let { neutral: i, primaryColors: a } = t(r);
	return {
		color: n ? a.accent : i.grey5,
		background: n ? c(a.accent, .05) : "transparent",
		width: "100%",
		padding: 0,
		cursor: "pointer",
		overflow: "hidden",
		borderRadius: 8,
		...!n && { "&:hover": {
			color: i.primary,
			background: r.palette.mode === e.Dark ? i.grey2 : i.grey1
		} },
		"&& > *": {
			boxSizing: "border-box",
			minHeight: 36,
			padding: 8,
			borderRadius: 8
		},
		"&& > a:focus-visible": {
			outline: `2px solid ${a.accentHover}`,
			outlineOffset: "-2px"
		}
	};
}), b = u(i)(({ theme: e }) => ({
	display: "flex",
	flexFlow: "column nowrap",
	alignItems: "center",
	flex: 1,
	gap: "16px",
	padding: 0,
	overflowX: "hidden",
	overflowY: "auto",
	[e.breakpoints.up("lg")]: { padding: "0 4px" }
})), x = u(a)({ padding: 0 }), S = u(a, { shouldForwardProp: (e) => e !== "noPadding" })(({ noPadding: e }) => ({
	padding: 0,
	"&& > *": { paddingInlineStart: e ? 0 : 8 }
})), C = u(n, { shouldForwardProp: (e) => e !== "isSidebarCollapsed" && e !== "disabled" })(({ disabled: e, isSidebarCollapsed: t }) => ({
	display: "flex",
	alignItems: "center",
	justifyContent: t ? "center" : "space-between",
	flexGrow: 1,
	color: "currentColor",
	textDecoration: "none",
	opacity: e ? .7 : 1,
	cursor: e ? "not-allowed" : "pointer",
	pointerEvents: e ? "none" : "auto"
})), w = u(o)({
	flexDirection: "row",
	alignItems: "center",
	justifyContent: "space-between",
	flexGrow: 1,
	color: "currentcolor",
	cursor: "pointer"
}), T = u(n, { shouldForwardProp: (e) => e !== "isOpen" })(({ isOpen: e }) => ({
	display: "flex",
	flexShrink: 0,
	width: 20,
	height: 20,
	alignItems: "center",
	justifyContent: "center",
	transform: e ? "rotate(180deg)" : "rotate(0deg)",
	transition: "transform 0.2s ease"
})), E = u(s)(({ theme: e }) => ({
	...e.typography.paragraphSecondary,
	marginInlineStart: 8,
	textDecoration: "none",
	whiteSpace: "nowrap",
	overflow: "hidden",
	textOverflow: "ellipsis"
})), D = u("footer", { shouldForwardProp: (e) => e !== "isCollapsed" })(({ theme: n, isCollapsed: r }) => ({
	backgroundColor: n.palette.mode === e.Dark ? t(n).neutral.black : t(n).neutral.white,
	marginTop: "auto",
	overflow: "hidden",
	color: t(n).neutral.primary,
	textAlign: "center",
	[n.breakpoints.up("lg")]: {
		flexShrink: 0,
		marginTop: 16,
		padding: r ? "16px 0 0" : "16px 12px 0",
		borderTop: `1px solid ${n.palette.borders.primary}`
	},
	[n.breakpoints.down("lg")]: { padding: "8px 16px" }
}));
export { h as AppLogo, T as DropdownIconWrapper, D as Footer, C as LinkBox, E as LinkText, b as List, S as ListChildItem, x as ListItem, _ as LogoCollapsedWrap, g as LogoWrap, w as MenuParentItem, v as SideBarToggledWrap, m as SidebarDrawer, y as SidebarItemBox };
