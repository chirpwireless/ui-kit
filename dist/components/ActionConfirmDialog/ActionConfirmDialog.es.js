import { ModalWindow as e } from "../ModalWindow/ModalWindow.es.js";
import { ModalButton as t } from "../ModalWindow/ModalButton.es.js";
import { Box as n, dialogClasses as r } from "@mui/material";
import { Fragment as i, jsx as a, jsxs as o } from "react/jsx-runtime";
import { useTranslation as s } from "react-i18next";
// src/components/ActionConfirmDialog/ActionConfirmDialog.tsx
var c = ({ isOpen: c, title: l, subTitle: u, icon: d, confirmButtonText: f, cancelButtonText: p, onCancel: m, onConfirm: h, onClose: g, buttonDirection: _ = "row", cancelButtonVariant: v = "secondary", confirmButtonVariant: y = "primary", isLoading: b, isDestructive: x = !1, sx: S, children: C, "data-automationid": w, confirmAutomationId: T, cancelAutomationId: E }) => {
	let { t: D } = s("uiKit"), O = p || (g ? D("Close") : void 0), k = f ? v : "primary";
	return /* @__PURE__ */ a(e, {
		open: c,
		...w ? { "data-automationid": w } : {},
		sx: S ? { [`& .${r.paper}`]: S } : void 0,
		width: "320px",
		title: l,
		text: u,
		icon: d,
		buttonDirection: _,
		actions: /* @__PURE__ */ o(i, { children: [O ? /* @__PURE__ */ a(t, {
			variant: x ? "tertiary" : k,
			onClick: p ? m : g,
			"data-automationid": E,
			children: O
		}) : null, f ? /* @__PURE__ */ a(t, {
			variant: x ? "dangerFilled" : y,
			onClick: h,
			disabled: b,
			isLoading: b,
			"data-automationid": T,
			children: f
		}) : null] }),
		children: C ? /* @__PURE__ */ a(n, {
			sx: {
				textAlign: "center",
				overflowWrap: "anywhere"
			},
			children: C
		}) : null
	});
};
export { c as ActionConfirmDialog };
