import { ModalWindow as e } from "../ModalWindow/ModalWindow.es.js";
import { ModalButton as t } from "../ModalWindow/ModalButton.es.js";
import { StatusIcon as n } from "../StatusIcon/StatusIcon.es.js";
import { Fragment as r, jsx as i, jsxs as a } from "react/jsx-runtime";
import { useTranslation as o } from "react-i18next";
// src/components/ActionDialog/index.tsx
var s = ({ isOpen: s, title: c, description: l, nodeDescription: u, buttonText: d, sx: f, status: p = "accent", icon: m, onApply: h, onClose: g, isLoading: _ }) => {
	let { t: v } = o("uiKit");
	return /* @__PURE__ */ i(e, {
		open: s,
		sx: f,
		width: "320px",
		title: c,
		text: u || l ? /* @__PURE__ */ a(r, { children: [u, l] }) : null,
		icon: m ?? /* @__PURE__ */ i(n, { type: p }),
		actions: /* @__PURE__ */ a(r, { children: [g ? /* @__PURE__ */ i(t, {
			variant: "secondary",
			onClick: g,
			children: v("Close")
		}) : null, /* @__PURE__ */ i(t, {
			variant: "primary",
			onClick: h,
			disabled: _,
			isLoading: _,
			children: d
		})] })
	});
};
export { s as ActionDialog };
