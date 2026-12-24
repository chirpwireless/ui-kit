import { Label as e } from "../Button/style.es.js";
import { Button as t } from "../Button/Button.es.js";
import { Label as n, LoaderSlot as r } from "./style.es.js";
import { CircularProgress as i } from "@mui/material";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/components/ModalWindow/ModalButton.tsx
var s = ({ children: s, isLoading: c = !1, ...l }) => /* @__PURE__ */ a(t, {
	...l,
	size: "medium",
	fullWidth: !0,
	children: /* @__PURE__ */ o(n, { children: [c ? /* @__PURE__ */ a(r, { children: /* @__PURE__ */ a(i, {
		size: 12,
		color: "inherit"
	}) }) : null, /* @__PURE__ */ a(e, { children: s })] })
});
export { s as ModalButton };
