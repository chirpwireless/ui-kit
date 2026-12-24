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
}, h = ({ title: h, size: g = "editor", status: _, icon: v, primaryButtonText: y, secondaryButtonText: b, onPrimaryAction: x, onSecondaryAction: S, children: C, customMaxWidth: w = m[g], disabledPrimaryButton: T = !1, isLoading: E, isDestructive: D = !1, hasUnsavedInput: O = !1, activeStep: k, steps: A, onClose: j, onBack: M, ...N }) => {
	let { t: P } = p("uiKit"), F = j === x && !T && !E, [I, L] = l(!1), R = j ?? S, z = () => O ? L(!0) : R?.(), B = S ?? (j && !F ? z : void 0), V = () => {
		L(!1), R?.();
	};
	return /* @__PURE__ */ f(n, {
		...N,
		onClose: t(R && !E ? z : void 0),
		title: h,
		width: w,
		icon: _ ? /* @__PURE__ */ d(i, { type: _ }) : v,
		header: k && A ? /* @__PURE__ */ f(c, { children: [M && k !== A[0] ? /* @__PURE__ */ d(s, {
			onClick: M,
			"aria-label": P("Back"),
			children: /* @__PURE__ */ d(e, {})
		}) : null, /* @__PURE__ */ d(o, {
			activeStep: k,
			steps: A,
			sx: {
				height: "20px",
				marginBottom: 0
			}
		})] }) : null,
		actions: /* @__PURE__ */ f(u, { children: [B ? /* @__PURE__ */ d(r, {
			variant: D ? "tertiary" : "secondary",
			onClick: B,
			children: b || P("Cancel")
		}) : null, /* @__PURE__ */ d(r, {
			variant: D ? "dangerFilled" : "primary",
			onClick: x,
			disabled: T || E,
			isLoading: E,
			children: y || P("Confirm")
		})] }),
		children: [C, I ? /* @__PURE__ */ d(a, {
			isOpen: !0,
			title: P("Leave without saving changes?"),
			subTitle: P("What you entered here will be lost."),
			confirmButtonText: P("Leave"),
			cancelButtonText: P("Back"),
			onConfirm: V,
			onCancel: () => L(!1)
		}) : null]
	});
};
export { h as BaseModal };
