import { SelectIcon as e } from "../../icons/SelectIcon/index.es.js";
import { InputLabel as t } from "./components/InputLabel/index.es.js";
import { Select as n } from "./style.es.js";
import { FormControl as r } from "@mui/material";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/components/Select/Select.tsx
var o = ({ label: o, labelId: s, ...c }) => {
	let l = !!o;
	return /* @__PURE__ */ a(r, {
		fullWidth: !0,
		children: [l ? /* @__PURE__ */ i(t, {
			labelId: s,
			label: o,
			className: c.error ? "Mui-error" : void 0
		}) : null, /* @__PURE__ */ i(n, {
			IconComponent: e,
			hasLabel: l,
			...c
		})]
	});
};
export { o as Select };
