import { closeOnEscape as e } from "../../helpers/close-on-escape.es.js";
import { ModalWindow as t } from "../ModalWindow/ModalWindow.es.js";
import { ModalButton as n } from "../ModalWindow/ModalButton.es.js";
import { StatusIcon as r } from "../StatusIcon/StatusIcon.es.js";
import { Fragment as i, jsx as a, jsxs as o } from "react/jsx-runtime";
import { useTranslation as s } from "react-i18next";
// src/components/ActionDialog/index.tsx
var c = ({ isOpen: c, title: l, description: u, nodeDescription: d, buttonText: f, sx: p, status: m = "accent", icon: h, onApply: g, onClose: _, isLoading: v }) => {
	let { t: y } = s("uiKit");
	return /* @__PURE__ */ a(t, {
		open: c,
		onClose: e(v ? void 0 : _),
		sx: p,
		width: "320px",
		title: l,
		text: d || u ? /* @__PURE__ */ o(i, { children: [d, u] }) : null,
		icon: h ?? /* @__PURE__ */ a(r, { type: m }),
		actions: /* @__PURE__ */ o(i, { children: [_ ? /* @__PURE__ */ a(n, {
			variant: "secondary",
			onClick: _,
			children: y("Close")
		}) : null, /* @__PURE__ */ a(n, {
			variant: "primary",
			onClick: g,
			disabled: v,
			isLoading: v,
			children: f
		})] })
	});
};
export { c as ActionDialog };
