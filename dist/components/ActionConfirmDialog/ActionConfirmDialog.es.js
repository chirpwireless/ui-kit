import { CloseIcon as e } from "../../icons/CloseIcon/index.es.js";
import { Button as t } from "../Button/Button.es.js";
import { closeOnEscape as n } from "../../helpers/close-on-escape.es.js";
import { ButtonGroup as r, CloseButton as i, Dialog as a, Wrapper as o } from "./style.es.js";
import { Box as s, CircularProgress as c, Stack as l, Typography as u } from "@mui/material";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
import { useTranslation as p } from "react-i18next";
// src/components/ActionConfirmDialog/ActionConfirmDialog.tsx
var m = ({ isOpen: m, title: h, subTitle: g, icon: _, confirmButtonText: v, cancelButtonText: y, onCancel: b, onConfirm: x, onClose: S, buttonDirection: C = "row", cancelButtonVariant: w = "secondary", confirmButtonVariant: T = "primary", isLoading: E, sx: D, children: O, "data-automationid": k, confirmAutomationId: A, cancelAutomationId: j }) => {
	let { t: M } = p("uiKit");
	return /* @__PURE__ */ d(a, {
		open: m,
		onClose: n(E ? void 0 : S ?? (y ? b : void 0)),
		...k ? { "data-automationid": k } : {},
		slotProps: { backdrop: { sx: {
			backdropFilter: "blur(5px)",
			background: "rgba(0, 0, 0, 0.12)"
		} } },
		sx: D ? { "& .MuiDialog-paper": D } : void 0,
		children: /* @__PURE__ */ f(o, { children: [
			S ? /* @__PURE__ */ d(i, {
				type: "button",
				onClick: S,
				"aria-label": M("Close"),
				children: /* @__PURE__ */ d(e, {})
			}) : null,
			_,
			/* @__PURE__ */ f(l, {
				sx: { gap: 2 },
				children: [/* @__PURE__ */ d(u, {
					variant: "subtitle1",
					children: h
				}), /* @__PURE__ */ d(u, {
					variant: "body1",
					color: "neutral.grey4",
					sx: { padding: "0px 26px" },
					children: g
				})]
			}),
			O,
			/* @__PURE__ */ f(r, {
				direction: C,
				children: [y ? /* @__PURE__ */ d(t, {
					variant: w,
					size: "medium",
					fullWidth: !0,
					onClick: b,
					"data-automationid": j,
					children: y
				}) : null, v ? /* @__PURE__ */ f(t, {
					variant: T,
					size: "medium",
					fullWidth: !0,
					onClick: x,
					disabled: E,
					"data-automationid": A,
					children: [E && /* @__PURE__ */ d(s, {
						sx: {
							width: "12px",
							marginLeft: "-12px",
							marginRight: "6px"
						},
						children: /* @__PURE__ */ d(c, {
							size: 12,
							sx: { color: "neutral.white" }
						})
					}), v || M("I agree")]
				}) : null]
			})
		] })
	});
};
export { m as ActionConfirmDialog };
