import { Button as e } from "../Button/Button.es.js";
import { Label as t, LoaderSlot as n } from "./style.es.js";
import { CircularProgress as r } from "@mui/material";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/components/ModalWindow/ModalButton.tsx
var o = ({ children: o, isLoading: s = !1, ...c }) => /* @__PURE__ */ i(e, {
	...c,
	size: "medium",
	fullWidth: !0,
	children: /* @__PURE__ */ a(t, { children: [s ? /* @__PURE__ */ i(n, { children: /* @__PURE__ */ i(r, {
		size: 12,
		color: "inherit"
	}) }) : null, o] })
});
export { o as ModalButton };
