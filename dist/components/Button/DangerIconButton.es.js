import { Button as e } from "./Button.es.js";
import { mergeSx as t } from "../../helpers/merge-sx.es.js";
import { Tooltip as n } from "../Tooltip/Tooltip.es.js";
import { jsx as r } from "react/jsx-runtime";
// src/components/Button/DangerIconButton.tsx
var i = {
	small: "28px",
	medium: "36px",
	big: "48px"
}, a = {
	small: "16px",
	medium: "20px",
	big: "20px"
}, o = ({ label: o, size: s, sx: c, children: l, ...u }) => /* @__PURE__ */ r(n, {
	title: o,
	children: /* @__PURE__ */ r(e, {
		...u,
		"aria-label": o,
		size: s,
		variant: "danger",
		sx: t({
			width: i[s],
			minWidth: i[s],
			padding: 0,
			"& svg": {
				width: a[s],
				height: a[s]
			}
		}, c),
		children: l
	})
});
export { o as DangerIconButton };
