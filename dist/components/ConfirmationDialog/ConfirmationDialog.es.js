import { ModalWindow as e } from "../ModalWindow/ModalWindow.es.js";
import { ModalButton as t } from "../ModalWindow/ModalButton.es.js";
import { StatusIcon as n } from "../StatusIcon/StatusIcon.es.js";
import { Box as r } from "@mui/material";
import { Fragment as i, jsx as a, jsxs as o } from "react/jsx-runtime";
import { useTranslation as s } from "react-i18next";
// src/components/ConfirmationDialog/ConfirmationDialog.tsx
var c = ({ isOpen: c, title: l, subTitle: u, status: d, icon: f, disabled: p = !1, confirmButtonText: m, cancelButtonText: h, children: g, onConfirm: _, onCancel: v, isLoading: y, isDestructive: b = !1, hideCancelButton: x, sx: S }) => {
	let { t: C } = s("uiKit");
	return /* @__PURE__ */ a(e, {
		open: c,
		sx: S,
		width: "320px",
		title: l,
		text: u,
		icon: d || f ? /* @__PURE__ */ a(n, {
			type: d ?? (b ? "delete" : "accent"),
			children: d ? null : f
		}) : null,
		actions: /* @__PURE__ */ o(i, { children: [x ? null : /* @__PURE__ */ a(t, {
			variant: b ? "tertiary" : "secondary",
			disabled: p,
			onClick: v,
			children: h || C("Cancel")
		}), /* @__PURE__ */ a(t, {
			className: x ? "confirmation-button" : void 0,
			variant: b ? "dangerFilled" : "primary",
			disabled: p || y,
			isLoading: y,
			onClick: _,
			children: m || C("Confirm")
		})] }),
		children: g ? /* @__PURE__ */ a(r, {
			sx: {
				textAlign: "center",
				overflowWrap: "anywhere"
			},
			children: g
		}) : null
	});
};
export { c as ConfirmationDialog };
