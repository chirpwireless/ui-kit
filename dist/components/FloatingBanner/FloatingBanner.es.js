import { Card as e, Heading as t, Place as n } from "./style.es.js";
import { Typography as r } from "@mui/material";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/components/FloatingBanner/FloatingBanner.tsx
var o = ({ title: o, detail: s, children: c, sx: l }) => /* @__PURE__ */ i(n, { children: /* @__PURE__ */ a(e, {
	role: "region",
	"aria-label": o,
	sx: l,
	children: [/* @__PURE__ */ a(t, { children: [/* @__PURE__ */ i(r, {
		component: "span",
		variant: "caption",
		sx: { color: "neutral.grey5" },
		children: o
	}), s ? /* @__PURE__ */ i(r, {
		component: "span",
		variant: "caption",
		sx: { color: "neutral.primary" },
		children: s
	}) : null] }), c]
}) });
export { o as FloatingBanner };
