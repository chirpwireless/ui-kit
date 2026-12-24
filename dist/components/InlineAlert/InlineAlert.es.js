import { Info as e } from "../../icons/Info/index.es.js";
import { WarningTriangleIcon as t } from "../../icons/WarningTriangleIcon.es.js";
import { Button as n } from "../Button/Button.es.js";
import { Actions as r, Alert as i, Content as a, Icon as o } from "./style.es.js";
import { Typography as s } from "@mui/material";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
// src/components/InlineAlert/InlineAlert.tsx
var u = {
	warning: /* @__PURE__ */ c(t, { "aria-hidden": !0 }),
	alert: /* @__PURE__ */ c(t, { "aria-hidden": !0 }),
	neutral: /* @__PURE__ */ c(e, { "aria-hidden": !0 })
}, d = ({ action: e, variant: t }) => {
	let { label: r, ...i } = e;
	return /* @__PURE__ */ c(n, {
		type: "button",
		...i,
		size: "small",
		variant: t,
		children: r
	});
}, f = ({ title: e, tone: t = "warning", children: n, action: f, secondaryAction: p, icon: m = u[t], sx: h }) => /* @__PURE__ */ l(i, {
	role: t === "alert" ? "alert" : "status",
	tone: t,
	sx: h,
	children: [
		m ? /* @__PURE__ */ c(o, {
			tone: t,
			children: m
		}) : null,
		/* @__PURE__ */ l(a, { children: [/* @__PURE__ */ c(s, {
			variant: "subtitle1",
			component: "p",
			sx: { color: "inherit" },
			children: e
		}), n ? /* @__PURE__ */ c(s, {
			variant: "body1",
			component: "div",
			sx: { color: "inherit" },
			children: n
		}) : null] }),
		f || p ? /* @__PURE__ */ l(r, { children: [p ? /* @__PURE__ */ c(d, {
			action: p,
			variant: "text"
		}) : null, f ? /* @__PURE__ */ c(d, {
			action: f,
			variant: "primary"
		}) : null] }) : null
	]
});
export { f as InlineAlert };
