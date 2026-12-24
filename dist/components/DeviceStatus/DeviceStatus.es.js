import { chirpPalette as e } from "../../theme/palette.es.js";
import { Tooltip as t } from "../Tooltip/Tooltip.es.js";
import { Charge as n, Digits as r, Glyph as i, Row as a } from "./style.es.js";
import { Box as o, Typography as s, useTheme as c } from "@mui/material";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
// src/components/DeviceStatus/DeviceStatus.tsx
var d = 100, f = 50, p = 25, m = 10, h = 9.5, g = 12, _ = "0.8 0.2", v = "M10.8225 5.32509L7.08063 10.8307C7.04636 10.8812 7.08248 10.9494 7.14345 10.9494H9.77459C9.82327 10.9494 9.85939 10.9945 9.84868 11.042L9.04214 14.6202C9.0238 14.7015 9.13103 14.7487 9.17862 14.6802L12.9172 9.29648C12.9521 9.24612 12.9161 9.17722 12.8548 9.17722H10.2248C10.1763 9.17722 10.1402 9.13241 10.1506 9.08505L10.9595 5.384C10.9774 5.30235 10.8695 5.25597 10.8225 5.32509Z", y = "M5.5 5.5L14.5 14.5", b = (e) => Math.round(Math.min(d, Math.max(0, e))), x = ({ isOnline: t }) => {
	let { alerts: n, neutral: r } = e(c());
	return /* @__PURE__ */ u(i, {
		viewBox: "0 0 20 20",
		"aria-hidden": !0,
		children: [
			/* @__PURE__ */ l("circle", {
				cx: m,
				cy: m,
				r: h,
				stroke: r.grey3
			}),
			/* @__PURE__ */ l("path", {
				d: v,
				fill: t ? n.success : r.grey4
			}),
			t ? null : /* @__PURE__ */ l("path", {
				d: y,
				stroke: r.grey5,
				strokeLinecap: "round"
			})
		]
	});
}, S = ({ isOnline: t, charge: a }) => {
	let { alerts: o, neutral: s } = e(c()), v = a < f ? o.warning : o.success, y = a < p ? o.alert : v, b = a < p ? o.alertText : s.primary, x = Math.max(1, Math.ceil(a / d * g));
	return /* @__PURE__ */ u(n, {
		"aria-hidden": !0,
		children: [/* @__PURE__ */ u(i, {
			viewBox: "0 0 20 20",
			children: [/* @__PURE__ */ l("circle", {
				cx: m,
				cy: m,
				r: h,
				stroke: s.grey3
			}), /* @__PURE__ */ l("circle", {
				cx: m,
				cy: m,
				r: h,
				pathLength: g,
				stroke: t ? y : s.grey5,
				strokeDasharray: `${Array.from({ length: x }, () => _).join(" ")} 0 ${g}`,
				transform: `rotate(-90 ${m} ${m})`
			})]
		}), /* @__PURE__ */ l(r, {
			isFull: a === d,
			style: { color: t ? b : s.grey5 },
			children: a
		})]
	});
}, C = ({ isOnline: e, label: n, charge: r, isIconOnly: i = !1 }) => {
	let c = r === void 0 ? void 0 : b(r), d = c === void 0 ? void 0 : `${c}%`;
	if (i) {
		let r = d ? `${n}, ${d}` : n;
		return /* @__PURE__ */ l(t, {
			title: r,
			children: /* @__PURE__ */ l(o, {
				role: "img",
				"aria-label": r,
				sx: { display: "flex" },
				children: c === void 0 || !e ? /* @__PURE__ */ l(x, { isOnline: e }) : /* @__PURE__ */ l(S, {
					isOnline: !0,
					charge: c
				})
			})
		});
	}
	return /* @__PURE__ */ u(a, { children: [c === void 0 ? /* @__PURE__ */ l(x, { isOnline: e }) : /* @__PURE__ */ l(o, {
		component: "span",
		role: "img",
		"aria-label": d,
		sx: { display: "flex" },
		children: /* @__PURE__ */ l(S, {
			isOnline: e,
			charge: c
		})
	}), /* @__PURE__ */ l(s, {
		component: "span",
		variant: "caption",
		sx: { color: "inherit" },
		children: n
	})] });
};
export { C as DeviceStatus };
