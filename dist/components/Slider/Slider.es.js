import { Slider as e } from "./style.es.js";
import { jsx as t } from "react/jsx-runtime";
// src/components/Slider/Slider.tsx
var n = ({ edgeLabels: n, min: r = 0, max: i = 100, ...a }) => /* @__PURE__ */ t(e, {
	...a,
	min: r,
	max: i,
	marks: n ? [{
		value: r,
		label: n[0]
	}, {
		value: i,
		label: n[1]
	}] : !1
});
export { n as Slider };
