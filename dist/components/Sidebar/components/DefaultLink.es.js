import { LinkBox as e } from "../style.es.js";
import { jsx as t } from "react/jsx-runtime";
// src/components/Sidebar/components/DefaultLink.tsx
var n = {
	target: "_blank",
	rel: "noopener noreferrer"
}, r = ({ href: r, isExternal: i, isActive: a, disabled: o, isSidebarCollapsed: s, onClick: c, children: l, className: u }) => /* @__PURE__ */ t(e, {
	component: "a",
	href: o ? "#" : r,
	onClick: c,
	disabled: o,
	isSidebarCollapsed: s,
	className: u,
	"aria-current": a ? "page" : void 0,
	...i ? n : {},
	children: l
});
export { r as DefaultLink };
