import { Button as e } from "../Button/Button.es.js";
import { Radio as t } from "../Radio/Radio.es.js";
import { closeOnEscape as n } from "../../helpers/close-on-escape.es.js";
import { ButtonGroup as r, Dialog as i, Text as a, TextWrapper as o, Wrapper as s } from "./style.es.js";
import { useState as c } from "react";
import { Divider as l, FormControlLabel as u, RadioGroup as d, Stack as f, Typography as p } from "@mui/material";
import { jsx as m, jsxs as h } from "react/jsx-runtime";
import { useTranslation as g } from "react-i18next";
// src/components/QuestionPromptModal/QuestionPromptModal.tsx
var _ = ({ isOpen: _, title: v, subTitle: y, icon: b, confirmText: x, cancelText: S, confirmButtonText: C, cancelButtonText: w, onCancel: T, onConfirm: E, buttonDirection: D }) => {
	let { t: O } = g("uiKit"), [k, A] = c(void 0), j = (e) => {
		A(e);
	};
	return /* @__PURE__ */ m(i, {
		open: _,
		onClose: n(T),
		slotProps: { backdrop: { sx: {
			backdropFilter: "blur(5px)",
			background: "rgba(0, 0, 0, 0.12)"
		} } },
		children: /* @__PURE__ */ h(s, { children: [
			b,
			/* @__PURE__ */ h(f, {
				sx: { gap: 3 },
				children: [/* @__PURE__ */ m(p, {
					variant: "caption",
					sx: { color: "neutral.grey5" },
					children: y
				}), /* @__PURE__ */ m(p, {
					variant: "h4",
					children: v
				})]
			}),
			/* @__PURE__ */ m(l, { sx: {
				borderColor: "borders.primary",
				width: "100%"
			} }),
			/* @__PURE__ */ h(o, { children: [/* @__PURE__ */ m(d, { children: /* @__PURE__ */ m(u, {
				sx: {
					margin: 0,
					gap: 2,
					alignItems: "start"
				},
				control: /* @__PURE__ */ m(t, {
					checked: k === !0,
					onClick: () => j(!0)
				}),
				label: /* @__PURE__ */ h(a, { children: [/* @__PURE__ */ h(p, {
					component: "span",
					children: [O("Yes"), ", "]
				}), x] })
			}) }), /* @__PURE__ */ m(d, { children: /* @__PURE__ */ m(u, {
				sx: {
					margin: 0,
					gap: 2,
					alignItems: "start"
				},
				control: /* @__PURE__ */ m(t, {
					checked: k === !1,
					onClick: () => j(!1)
				}),
				label: /* @__PURE__ */ h(a, { children: [/* @__PURE__ */ h(p, {
					component: "span",
					children: [O("No"), ", "]
				}), S] })
			}) })] }),
			/* @__PURE__ */ h(r, {
				direction: D,
				children: [/* @__PURE__ */ m(e, {
					variant: "secondary",
					size: "medium",
					fullWidth: !0,
					onClick: T,
					children: w || O("Back")
				}), /* @__PURE__ */ m(e, {
					variant: "primary",
					size: "medium",
					fullWidth: !0,
					onClick: () => E(k),
					disabled: k === void 0,
					children: C || O("Continue")
				})]
			})
		] })
	});
};
export { _ as QuestionPromptModal };
