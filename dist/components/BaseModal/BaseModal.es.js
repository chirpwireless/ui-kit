import { BackIcon as e } from "../../icons/BackIcon/index.es.js";
import { closeOnEscape as t } from "../../helpers/close-on-escape.es.js";
import { ModalWindow as n } from "../ModalWindow/ModalWindow.es.js";
import { ModalButton as r } from "../ModalWindow/ModalButton.es.js";
import { StatusIcon as i } from "../StatusIcon/StatusIcon.es.js";
import { ConfirmationDialog as a } from "../ConfirmationDialog/ConfirmationDialog.es.js";
import { Stepper as o } from "../Stepper/Stepper.es.js";
import { BackIconButton as s, Steps as c } from "./style.es.js";
import { useState as l } from "react";
import { Fragment as u, jsx as d, jsxs as f } from "react/jsx-runtime";
import { useTranslation as p } from "react-i18next";
// src/components/BaseModal/BaseModal.tsx
var m = {
	status: "320px",
	list: "400px",
	content: "520px",
	editor: "650px"
}, h = ({ title: h, size: g = "editor", status: _, icon: v, primaryButtonText: y, secondaryButtonText: b, onPrimaryAction: x, onSecondaryAction: S, children: C, actions: w, customMaxWidth: T = m[g], disabledPrimaryButton: E = !1, isLoading: D, isDestructive: O = !1, hasUnsavedInput: k = !1, activeStep: A, steps: j, onClose: M, onBack: N, ...P }) => {
	let { t: F } = p("uiKit"), I = M === x && !E && !D, [L, R] = l(!1), z = M ?? S, B = () => k ? R(!0) : z?.(), V = S ?? (M && !I ? B : void 0), H = /* @__PURE__ */ f(u, { children: [V ? /* @__PURE__ */ d(r, {
		variant: O ? "tertiary" : "secondary",
		onClick: V,
		children: b || F("Cancel")
	}) : null, /* @__PURE__ */ d(r, {
		variant: O ? "dangerFilled" : "primary",
		onClick: x,
		disabled: E || D,
		isLoading: D,
		children: y || F("Confirm")
	})] }), U = () => {
		R(!1), z?.();
	};
	return /* @__PURE__ */ f(n, {
		...P,
		onClose: t(z && !D ? B : void 0),
		title: h,
		width: T,
		icon: _ ? /* @__PURE__ */ d(i, { type: _ }) : v,
		header: A && j ? /* @__PURE__ */ f(c, { children: [N && A !== j[0] ? /* @__PURE__ */ d(s, {
			onClick: N,
			"aria-label": F("Back"),
			children: /* @__PURE__ */ d(e, {})
		}) : null, /* @__PURE__ */ d(o, {
			activeStep: A,
			steps: j,
			sx: {
				height: "20px",
				marginBottom: 0
			}
		})] }) : null,
		actions: w === void 0 ? H : w,
		children: [C, L ? /* @__PURE__ */ d(a, {
			isOpen: !0,
			title: F("Leave without saving changes?"),
			subTitle: F("What you entered here will be lost."),
			confirmButtonText: F("Leave"),
			cancelButtonText: F("Back"),
			onConfirm: U,
			onCancel: () => R(!1)
		}) : null]
	});
};
export { h as BaseModal };
