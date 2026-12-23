import { BackIcon as e } from "../../icons/BackIcon/index.es.js";
import { ModalWindow as t } from "../ModalWindow/ModalWindow.es.js";
import { ModalButton as n } from "../ModalWindow/ModalButton.es.js";
import { StatusIcon as r } from "../StatusIcon/StatusIcon.es.js";
import { Stepper as i } from "../Stepper/Stepper.es.js";
import { BackIconButton as a } from "./style.es.js";
import "react";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
import { useTranslation as l } from "react-i18next";
// src/components/BaseModal/BaseModal.tsx
var u = {
	status: "320px",
	list: "400px",
	content: "520px",
	editor: "650px"
}, d = ({ title: d, size: f = "editor", status: p, icon: m, primaryButtonText: h, secondaryButtonText: g, onPrimaryAction: _, onSecondaryAction: v, children: y, customMaxWidth: b = u[f], disabledPrimaryButton: x = !1, isLoading: S, isDestructive: C = !1, activeStep: w, steps: T, onClose: E, onBack: D, ...O }) => {
	let { t: k } = l("uiKit"), A = v ?? (E === _ && !x ? void 0 : E);
	return /* @__PURE__ */ c(t, {
		...O,
		title: d,
		width: b,
		icon: p ? /* @__PURE__ */ s(r, { type: p }) : m,
		header: w && T ? /* @__PURE__ */ s(i, {
			activeStep: w,
			steps: T,
			sx: { marginBottom: "8px" }
		}) : null,
		actions: /* @__PURE__ */ c(o, { children: [A ? /* @__PURE__ */ s(n, {
			variant: C ? "tertiary" : "secondary",
			onClick: A,
			children: g || k("Cancel")
		}) : null, /* @__PURE__ */ s(n, {
			variant: C ? "dangerFilled" : "primary",
			onClick: _,
			disabled: x || S,
			isLoading: S,
			children: h || k("Confirm")
		})] }),
		children: [D && T?.length && w !== T[0] ? /* @__PURE__ */ s(a, {
			onClick: D,
			"aria-label": k("Back"),
			children: /* @__PURE__ */ s(e, {})
		}) : null, y]
	});
};
export { d as BaseModal };
