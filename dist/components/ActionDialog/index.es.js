import { ModalWindow as e } from "../ModalWindow/ModalWindow.es.js";
import { ModalButton as t } from "../ModalWindow/ModalButton.es.js";
import { StatusIcon as n } from "../StatusIcon/StatusIcon.es.js";
import { Fragment as r, jsx as i, jsxs as a } from "react/jsx-runtime";
import { useTranslation as o } from "react-i18next";
// src/components/ActionDialog/index.tsx
var s = ({ isOpen: s, title: c, description: l, nodeDescription: u, buttonText: d, sx: f, icon: p, onApply: m, onClose: h, isLoading: g }) => {
	let { t: _ } = o("uiKit");
	return /* @__PURE__ */ i(e, {
		open: s,
		sx: f,
		width: "320px",
		title: c,
		text: u || l ? /* @__PURE__ */ a(r, { children: [u, l] }) : null,
		icon: p ?? /* @__PURE__ */ i(n, { type: "success" }),
		actions: /* @__PURE__ */ a(r, { children: [h ? /* @__PURE__ */ i(t, {
			variant: "secondary",
			onClick: h,
			children: _("Close")
		}) : null, /* @__PURE__ */ i(t, {
			variant: "primary",
			onClick: m,
			disabled: g,
			isLoading: g,
			children: d
		})] })
	});
};
export { s as ActionDialog };
