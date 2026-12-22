import { Pill as e } from "./style.es.js";
import { Typography as t } from "@mui/material";
import { jsx as n } from "react/jsx-runtime";
// src/components/StatusPill/StatusPill.tsx
var r = ({ tone: r, children: i, sx: a }) => /* @__PURE__ */ n(e, {
	tone: r,
	sx: a,
	children: /* @__PURE__ */ n(t, {
		component: "span",
		variant: "caption",
		noWrap: !0,
		sx: {
			color: "inherit",
			minWidth: 0
		},
		children: i
	})
});
export { r as StatusPill };
