import { Badge as e, SimpleBadge as t } from "./style.es.js";
import { forwardRef as n } from "react";
import { Typography as r } from "@mui/material";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/components/Badge/index.tsx
var o = ({ children: e }) => /* @__PURE__ */ i(r, {
	component: "span",
	variant: "caption",
	noWrap: !0,
	sx: {
		color: "inherit",
		minWidth: 0
	},
	children: e
}), s = n(({ index: t, text: n, state: r = "default", icon: s, sx: c, getRef: l }, u) => n ? /* @__PURE__ */ a(e, {
	ref: l ? l(t ?? 0) : u,
	state: r,
	sx: c,
	children: [s, /* @__PURE__ */ i(o, { children: n })]
}) : null), c = ({ text: e }) => /* @__PURE__ */ i(t, {
	state: "default",
	children: /* @__PURE__ */ i(o, { children: e })
});
s.displayName = "Badge";
export { s as Badge, c as SimpleBadge };
