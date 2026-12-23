import { mergeSx as e } from "../../../../helpers/merge-sx.es.js";
import { fieldLabel as t } from "../../../../styles/field.es.js";
import { InputLabel as n } from "@mui/material";
import { jsx as r } from "react/jsx-runtime";
// src/components/Select/components/InputLabel/index.tsx
var i = ({ labelId: i, label: a, className: o, sx: s }) => /* @__PURE__ */ r(n, {
	id: i,
	shrink: !0,
	className: o,
	sx: e((e) => ({
		...t(e),
		top: 0
	}), s),
	children: a
});
export { i as InputLabel };
