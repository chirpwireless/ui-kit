import { Button as e, Label as t } from "./style.es.js";
import { Children as n } from "react";
import { jsx as r } from "react/jsx-runtime";
// src/components/Button/Button.tsx
var i = (e) => typeof e == "string" || typeof e == "number", a = (e) => {
	let a = [];
	return n.toArray(e).forEach((e) => {
		let t = a[a.length - 1];
		i(e) && i(t) ? a[a.length - 1] = `${t}${e}` : a.push(e);
	}), a.map((e, n) => i(e) && String(e).trim() ? /* @__PURE__ */ r(t, { children: e }, n) : e);
}, o = ({ children: t, ...n }) => /* @__PURE__ */ r(e, {
	...n,
	disableRipple: !0,
	children: a(t)
});
export { o as Button };
