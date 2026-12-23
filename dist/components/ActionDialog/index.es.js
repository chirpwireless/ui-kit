import { CheckCircleIcon as e } from "../../icons/CheckCircleIcon/index.es.js";
import { CloseIcon as t } from "../../icons/CloseIcon/index.es.js";
import { Button as n } from "../Button/Button.es.js";
import { closeOnEscape as r } from "../../helpers/close-on-escape.es.js";
import { Loader as i } from "../Loader/index.es.js";
import { Card as a, CloseIconButton as o, Dialog as s, IconWrapper as c } from "./style.es.js";
import { Typography as l, useTheme as u } from "@mui/material";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
// src/components/ActionDialog/index.tsx
var p = ({ isOpen: p, title: m, description: h, nodeDescription: g, buttonText: _, sx: v, icon: y, onApply: b, onClose: x, isLoading: S }) => {
	let { palette: C } = u();
	return /* @__PURE__ */ f(s, {
		open: p,
		onClose: r(S ? void 0 : x),
		sx: v,
		children: [x && /* @__PURE__ */ d(o, {
			onClick: x,
			children: /* @__PURE__ */ d(t, {})
		}), /* @__PURE__ */ f(a, { children: [
			/* @__PURE__ */ d(c, { children: y ?? /* @__PURE__ */ d(e, { color: C.primary.main }) }),
			/* @__PURE__ */ d(l, {
				color: "neutral.primary",
				sx: {
					mt: "24px",
					fontSize: "16px",
					lineHeight: "20px",
					fontWeight: 500,
					textAlign: "center"
				},
				children: m
			}),
			g || null,
			h ? /* @__PURE__ */ d(l, {
				color: "neutral.grey4",
				sx: {
					mt: 3,
					fontSize: "13px",
					lineHeight: "20px",
					textAlign: "center"
				},
				children: h
			}) : null,
			/* @__PURE__ */ d(n, {
				size: "medium",
				sx: { marginTop: 6 },
				variant: "primary",
				fullWidth: !0,
				onClick: b,
				disabled: S,
				children: S ? /* @__PURE__ */ d(i, {
					color: "inherit",
					size: 18
				}) : _
			})
		] })]
	});
};
export { p as ActionDialog };
