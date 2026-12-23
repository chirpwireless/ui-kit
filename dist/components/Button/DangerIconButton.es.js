import { Button as e } from "./Button.es.js";
import { mergeSx as t } from "../../helpers/merge-sx.es.js";
import { Tooltip as n } from "../Tooltip/Tooltip.es.js";
import { jsx as r } from "react/jsx-runtime";
// src/components/Button/DangerIconButton.tsx
var i = {
	small: "28px",
	medium: "36px",
	big: "48px"
}, a = ({ label: a, size: o, sx: s, children: c, ...l }) => /* @__PURE__ */ r(n, {
	title: a,
	children: /* @__PURE__ */ r(e, {
		...l,
		"aria-label": a,
		size: o,
		variant: "danger",
		sx: t({
			width: i[o],
			minWidth: i[o],
			padding: 0
		}, s),
		children: c
	})
});
export { a as DangerIconButton };
