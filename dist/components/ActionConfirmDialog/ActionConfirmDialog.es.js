import { closeOnEscape as e } from "../../helpers/close-on-escape.es.js";
import { ModalWindow as t } from "../ModalWindow/ModalWindow.es.js";
import { ModalButton as n } from "../ModalWindow/ModalButton.es.js";
import { Box as r, dialogClasses as i } from "@mui/material";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
import { useTranslation as c } from "react-i18next";
// src/components/ActionConfirmDialog/ActionConfirmDialog.tsx
var l = ({ isOpen: l, title: u, subTitle: d, icon: f, confirmButtonText: p, cancelButtonText: m, onCancel: h, onConfirm: g, onClose: _, buttonDirection: v = "row", cancelButtonVariant: y = "secondary", confirmButtonVariant: b = "primary", isLoading: x, isDestructive: S = !1, sx: C, children: w, "data-automationid": T, confirmAutomationId: E, cancelAutomationId: D }) => {
	let { t: O } = c("uiKit"), k = m || (_ ? O("Close") : void 0), A = p ? y : "primary";
	return /* @__PURE__ */ o(t, {
		open: l,
		onClose: e(x ? void 0 : _ ?? (m ? h : void 0)),
		...T ? { "data-automationid": T } : {},
		sx: C ? { [`& .${i.paper}`]: C } : void 0,
		width: "320px",
		title: u,
		text: d,
		icon: f,
		buttonDirection: v,
		actions: /* @__PURE__ */ s(a, { children: [k ? /* @__PURE__ */ o(n, {
			variant: S ? "tertiary" : A,
			onClick: m ? h : _,
			"data-automationid": D,
			children: k
		}) : null, p ? /* @__PURE__ */ o(n, {
			variant: S ? "dangerFilled" : b,
			onClick: g,
			disabled: x,
			isLoading: x,
			"data-automationid": E,
			children: p
		}) : null] }),
		children: w ? /* @__PURE__ */ o(r, {
			sx: {
				textAlign: "center",
				overflowWrap: "anywhere"
			},
			children: w
		}) : null
	});
};
export { l as ActionConfirmDialog };
