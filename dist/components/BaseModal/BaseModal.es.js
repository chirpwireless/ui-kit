import { BackIcon as e } from "../../icons/BackIcon/index.es.js";
import { ModalWindow as t } from "../ModalWindow/ModalWindow.es.js";
import { ModalButton as n } from "../ModalWindow/ModalButton.es.js";
import { StatusIcon as r } from "../StatusIcon/StatusIcon.es.js";
import { Stepper as i } from "../Stepper/Stepper.es.js";
import { BackIconButton as a, Steps as o } from "./style.es.js";
import "react";
import { Fragment as s, jsx as c, jsxs as l } from "react/jsx-runtime";
import { useTranslation as u } from "react-i18next";
// src/components/BaseModal/BaseModal.tsx
var d = {
	status: "320px",
	list: "400px",
	content: "520px",
	editor: "650px"
}, f = ({ title: f, size: p = "editor", status: m, icon: h, primaryButtonText: g, secondaryButtonText: _, onPrimaryAction: v, onSecondaryAction: y, children: b, customMaxWidth: x = d[p], disabledPrimaryButton: S = !1, isLoading: C, isDestructive: w = !1, activeStep: T, steps: E, onClose: D, onBack: O, ...k }) => {
	let { t: A } = u("uiKit"), j = y ?? (D === v && !S ? void 0 : D);
	return /* @__PURE__ */ c(t, {
		...k,
		title: f,
		width: x,
		icon: m ? /* @__PURE__ */ c(r, { type: m }) : h,
		header: T && E ? /* @__PURE__ */ l(o, { children: [O && T !== E[0] ? /* @__PURE__ */ c(a, {
			onClick: O,
			"aria-label": A("Back"),
			children: /* @__PURE__ */ c(e, {})
		}) : null, /* @__PURE__ */ c(i, {
			activeStep: T,
			steps: E,
			sx: {
				height: "20px",
				marginBottom: 0
			}
		})] }) : null,
		actions: /* @__PURE__ */ l(s, { children: [j ? /* @__PURE__ */ c(n, {
			variant: w ? "tertiary" : "secondary",
			onClick: j,
			children: _ || A("Cancel")
		}) : null, /* @__PURE__ */ c(n, {
			variant: w ? "dangerFilled" : "primary",
			onClick: v,
			disabled: S || C,
			isLoading: C,
			children: g || A("Confirm")
		})] }),
		children: b
	});
};
export { f as BaseModal };
