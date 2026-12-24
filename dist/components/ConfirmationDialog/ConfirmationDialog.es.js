import { closeOnEscape as e } from "../../helpers/close-on-escape.es.js";
import { ModalWindow as t } from "../ModalWindow/ModalWindow.es.js";
import { ModalButton as n } from "../ModalWindow/ModalButton.es.js";
import { StatusIcon as r } from "../StatusIcon/StatusIcon.es.js";
import { Box as i } from "@mui/material";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
import { useTranslation as c } from "react-i18next";
// src/components/ConfirmationDialog/ConfirmationDialog.tsx
var l = ({ isOpen: l, title: u, subTitle: d, status: f, icon: p, disabled: m = !1, confirmButtonText: h, cancelButtonText: g, children: _, onConfirm: v, onCancel: y, isLoading: b, isDestructive: x = !1, hideCancelButton: S, sx: C }) => {
	let { t: w } = c("uiKit"), T = x ? "delete" : "accent";
	return /* @__PURE__ */ o(t, {
		open: l,
		onClose: e(b ? void 0 : y),
		sx: C,
		width: "320px",
		title: u,
		text: d,
		icon: f || p ? /* @__PURE__ */ o(r, {
			type: f ?? T,
			children: f ? null : p
		}) : null,
		actions: /* @__PURE__ */ s(a, { children: [S ? null : /* @__PURE__ */ o(n, {
			variant: x ? "tertiary" : "secondary",
			onClick: y,
			children: g || w("Cancel")
		}), /* @__PURE__ */ o(n, {
			className: S ? "confirmation-button" : void 0,
			variant: x ? "dangerFilled" : "primary",
			disabled: m || b,
			isLoading: b,
			onClick: v,
			children: h || w("Confirm")
		})] }),
		children: _ ? /* @__PURE__ */ o(i, {
			sx: {
				textAlign: "center",
				overflowWrap: "anywhere"
			},
			children: _
		}) : null
	});
};
export { l as ConfirmationDialog };
