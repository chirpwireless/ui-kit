import { CheckCircleOutlinedIcon as e } from "../../icons/CheckCircleOutlinedIcon/index.es.js";
import { CloseIcon as t } from "../../icons/CloseIcon/index.es.js";
import { WarningTriangleIcon as n } from "../../icons/WarningTriangleIcon.es.js";
import { ActionButton as r, CloseButton as i, Content as a, IconWrap as o, Root as s, Text as c, Title as l } from "./style.es.js";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
import { useTranslation as f } from "react-i18next";
import { toast as p } from "react-toastify";
// src/components/Toast/Toast.tsx
var m = {
	error: n,
	warning: n,
	success: e
}, h = ({ id: e, status: n, message: h, action: g }) => {
	let { t: _ } = f("uiKit"), v = m[n];
	return /* @__PURE__ */ d(s, {
		status: n,
		children: [
			/* @__PURE__ */ u(o, { children: /* @__PURE__ */ u(v, {
				width: 32,
				height: 32,
				"aria-hidden": !0
			}) }),
			/* @__PURE__ */ d(a, { children: [
				/* @__PURE__ */ u(l, {
					variant: "subtitle1",
					children: _(n)
				}),
				/* @__PURE__ */ u(c, {
					variant: "body1",
					component: "div",
					children: h
				}),
				g ? /* @__PURE__ */ u(r, {
					size: "small",
					variant: "tertiary",
					onClick: () => {
						g?.onClick(), p.dismiss(e);
					},
					children: g.label
				}) : null
			] }),
			/* @__PURE__ */ u(i, {
				onClick: () => p.dismiss(e),
				"aria-label": _("Close"),
				disableRipple: !0,
				children: /* @__PURE__ */ u(t, { "aria-hidden": !0 })
			})
		]
	});
};
export { h as Toast };
