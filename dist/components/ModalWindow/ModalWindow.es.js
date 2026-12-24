import { chirpPalette as e } from "../../theme/palette.es.js";
import { Actions as t, Column as n, Dialog as r, Header as i, Icon as a, Titles as o } from "./style.es.js";
import { useId as s } from "react";
import { Typography as c } from "@mui/material";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
// src/components/ModalWindow/ModalWindow.tsx
var d = ({ title: d, subtitle: f, text: p, icon: m, header: h, width: g, actions: _, buttonDirection: v = "row", children: y, ...b }) => {
	let x = s(), S = !!(h || d || f || p), C = [f && `${x}-subtitle`, p && `${x}-text`].filter(Boolean).join(" ");
	return /* @__PURE__ */ l(r, {
		width: g,
		"aria-labelledby": d ? `${x}-title` : void 0,
		"aria-describedby": C || void 0,
		slotProps: { backdrop: { sx: {
			backdropFilter: "blur(8px)",
			background: (t) => e(t).borders.primary
		} } },
		...b,
		children: /* @__PURE__ */ u(n, { children: [
			m ? /* @__PURE__ */ l(a, { children: m }) : null,
			S ? /* @__PURE__ */ u(i, { children: [h || d || f ? /* @__PURE__ */ u(o, { children: [
				h,
				d ? /* @__PURE__ */ l(c, {
					id: `${x}-title`,
					variant: "subtitle1",
					component: "h2",
					sx: { color: "neutral.primary" },
					children: d
				}) : null,
				f ? /* @__PURE__ */ l(c, {
					id: `${x}-subtitle`,
					variant: "caption",
					component: "p",
					sx: { color: "neutral.grey5" },
					children: f
				}) : null
			] }) : null, p ? /* @__PURE__ */ l(c, {
				id: `${x}-text`,
				variant: "body1",
				component: "div",
				sx: {
					color: "neutral.grey5",
					whiteSpace: "pre-line"
				},
				children: p
			}) : null] }) : null,
			y,
			_ ? /* @__PURE__ */ l(t, {
				direction: v,
				children: _
			}) : null
		] })
	});
};
export { d as ModalWindow };
