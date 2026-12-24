import { mergeSx as e } from "../../helpers/merge-sx.es.js";
import { Box as t, Tooltip as n } from "@mui/material";
import { jsx as r } from "react/jsx-runtime";
// src/components/Tooltip/Tooltip.tsx
var i = ({ children: i, tooltipProps: a, childrenProps: o, ...s }) => /* @__PURE__ */ r(n, {
	slotProps: { tooltip: { sx: a } },
	...s,
	children: /* @__PURE__ */ r(t, {
		sx: e({
			display: "inline-block",
			height: "min-content",
			width: "min-content",
			maxWidth: "100%"
		}, o),
		children: i
	})
});
export { i as Tooltip };
