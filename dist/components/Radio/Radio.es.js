import { Radio as e, Ring as t } from "./style.es.js";
import { jsx as n } from "react/jsx-runtime";
// src/components/Radio/Radio.tsx
var r = (r) => /* @__PURE__ */ n(e, {
	...r,
	disableRipple: !0,
	icon: /* @__PURE__ */ n(t, { className: "radio-ring" }),
	checkedIcon: /* @__PURE__ */ n(t, {
		className: "radio-ring",
		isChecked: !0
	})
});
export { r as Radio };
