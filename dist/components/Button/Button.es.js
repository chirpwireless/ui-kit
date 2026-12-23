import { Button as e, Label as t } from "./style.es.js";
import { Children as n } from "react";
import { jsx as r } from "react/jsx-runtime";
// src/components/Button/Button.tsx
var i = (e) => typeof e == "string" || typeof e == "number", a = (e) => n.toArray(e).reduce((e, t) => {
	let n = e[e.length - 1];
	return n && i(t) && i(n[0]) ? n.push(t) : e.push([t]), e;
}, []).map((e, n) => i(e[0]) ? /* @__PURE__ */ r(t, { children: e }, n) : e[0]), o = ({ children: t, ...n }) => /* @__PURE__ */ r(e, {
	...n,
	disableRipple: !0,
	children: a(t)
});
export { o as Button };
