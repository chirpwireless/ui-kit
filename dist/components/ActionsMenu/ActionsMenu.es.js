import { cloneElement as e, useState as t } from "react";
import { Menu as n, MenuItem as r } from "@mui/material";
import { Fragment as i, jsx as a, jsxs as o } from "react/jsx-runtime";
// src/components/ActionsMenu/ActionsMenu.tsx
var s = ({ actions: s, children: c, transformOrigin: l = {
	vertical: "top",
	horizontal: "left"
} }) => {
	let [u, d] = t(null), f = (e) => {
		e.stopPropagation();
		let t = e.currentTarget.getBoundingClientRect();
		d({
			top: t.bottom,
			left: t.right
		});
		let n = c.props;
		n.onClick && n.onClick(e);
	}, p = () => {
		d(null);
	}, m = (e) => (t) => {
		t.stopPropagation(), e.onClick(), p();
	};
	return /* @__PURE__ */ o(i, { children: [e(c, { onClick: f }), /* @__PURE__ */ a(n, {
		open: !!u,
		onClose: p,
		anchorReference: "anchorPosition",
		anchorPosition: u ? {
			top: u.top,
			left: u.left
		} : void 0,
		transformOrigin: l,
		slotProps: { paper: { sx: { minWidth: "160px" } } },
		children: s.map((e, t) => /* @__PURE__ */ o(r, {
			disabled: e.disabled,
			onClick: m(e),
			children: [e.icon, e.label]
		}, t))
	})] });
};
export { s as ActionsMenu };
