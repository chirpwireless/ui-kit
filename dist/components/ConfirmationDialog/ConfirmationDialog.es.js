import { CloseIcon as e } from "../../icons/CloseIcon/index.es.js";
import { Button as t } from "../Button/Button.es.js";
import { StackRowJB as n } from "../Stacks/index.es.js";
import { closeOnEscape as r } from "../../helpers/close-on-escape.es.js";
import { CloseIconButton as i, Content as a, Dialog as o, IconWrapper as s, LoaderWrapper as c } from "./style.es.js";
import { Box as l, CircularProgress as u, Typography as d } from "@mui/material";
import { jsx as f, jsxs as p } from "react/jsx-runtime";
import { useTranslation as m } from "react-i18next";
// src/components/ConfirmationDialog/ConfirmationDialog.tsx
var h = ({ isOpen: h, title: g, subTitle: _, icon: v, disabled: y = !1, confirmButtonText: b, cancelButtonText: x, children: S, onConfirm: C, onCancel: w, isLoading: T, hideCancelButton: E, sx: D }) => {
	let { t: O } = m("uiKit");
	return /* @__PURE__ */ p(o, {
		open: h,
		onClose: r(T ? void 0 : w),
		sx: D,
		children: [
			/* @__PURE__ */ f(i, {
				onClick: w,
				children: /* @__PURE__ */ f(e, {})
			}),
			v && /* @__PURE__ */ f(s, { children: v }),
			/* @__PURE__ */ p(a, { children: [
				g ? /* @__PURE__ */ f(d, {
					sx: {
						fontSize: "16px",
						lineHeight: "20px"
					},
					children: g
				}) : null,
				_ ? /* @__PURE__ */ f(d, {
					color: "neutral.grey4",
					sx: {
						fontSize: "12px",
						lineHeight: "16px"
					},
					children: _
				}) : null,
				S
			] }),
			E ? /* @__PURE__ */ f(t, {
				className: "confirmation-button",
				variant: "primary",
				size: "medium",
				disabled: y || T,
				onClick: C,
				sx: { width: "50%" },
				children: /* @__PURE__ */ p(c, { children: [T ? /* @__PURE__ */ f(u, {
					size: 12,
					sx: { color: "neutral.white" }
				}) : /* @__PURE__ */ f(l, { sx: { width: "12px" } }), b || O("Confirm")] })
			}) : /* @__PURE__ */ p(n, {
				sx: { width: "100%" },
				children: [/* @__PURE__ */ f(t, {
					variant: "secondary",
					size: "medium",
					disabled: y,
					onClick: w,
					sx: { width: "50%" },
					children: x || O("Cancel")
				}), /* @__PURE__ */ f(t, {
					variant: "primary",
					size: "medium",
					disabled: y || T,
					onClick: C,
					sx: { width: "50%" },
					children: /* @__PURE__ */ p(c, { children: [T ? /* @__PURE__ */ f(u, {
						size: 12,
						sx: { color: "neutral.white" }
					}) : /* @__PURE__ */ f(l, { sx: { width: "12px" } }), b || O("Confirm")] })
				})]
			})
		]
	});
};
export { h as ConfirmationDialog };
