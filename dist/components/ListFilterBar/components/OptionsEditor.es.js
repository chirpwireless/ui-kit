import { Button as e } from "../../Button/Button.es.js";
import { SearchInput as t } from "../../SearchInput/index.es.js";
import { Checkbox as n } from "../../Checkbox/Checkbox.es.js";
import "../sizes.es.js";
import { OptionList as r, OptionRow as i } from "../style.es.js";
import { Skeleton as a } from "../../Skeleton/Skeleton.es.js";
import { useState as o } from "react";
import { Stack as s, Typography as c } from "@mui/material";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
import { useTranslation as d } from "react-i18next";
// src/components/ListFilterBar/components/OptionsEditor.tsx
var f = 9, p = 3, m = ({ values: e, unavailable: t = [] } = {}) => (e ?? []).filter((e) => !t.includes(e)), h = ({ field: h, current: g, maxValues: _, onApply: v }) => {
	let { t: y } = d("uiKit", { keyPrefix: "ListFilterBar" }), [b, x] = o(() => m(g)), [S, C] = o(""), [w, T] = o(h.options);
	!w && h.options && (T(h.options), x(m(g)));
	let E = w !== void 0 && w.length >= f, D = S.trim().toLowerCase(), O = w?.filter(({ label: e }) => e.toLowerCase().includes(D)) ?? [], k = b.length >= _, A = (e) => x((t) => t.includes(e) ? t.filter((t) => t !== e) : [...t, e]);
	return /* @__PURE__ */ u(s, {
		sx: { gap: 3 },
		children: [
			/* @__PURE__ */ l(c, {
				variant: "subtitle1",
				sx: { color: "neutral.primary" },
				children: h.label
			}),
			E && /* @__PURE__ */ l(t, {
				autoFocus: !0,
				size: "small",
				sx: { width: "100%" },
				value: S,
				onChange: C,
				placeholder: h.searchPlaceholder ?? y("Search")
			}),
			/* @__PURE__ */ u(r, {
				role: "group",
				"aria-label": h.label,
				children: [
					w === void 0 && Array.from({ length: p }, (e, t) => /* @__PURE__ */ l(a, { sx: { height: (e) => e.spacing(9) } }, t)),
					O.map(({ value: e, label: t }, r) => {
						let a = b.includes(e);
						return /* @__PURE__ */ u(i, { children: [/* @__PURE__ */ l(n, {
							autoFocus: !E && r === 0,
							checked: a,
							disabled: k && !a,
							onChange: () => A(e)
						}), /* @__PURE__ */ l(c, {
							variant: "body1",
							sx: {
								color: "neutral.primary",
								overflowWrap: "anywhere"
							},
							children: t
						})] }, e);
					}),
					w !== void 0 && O.length === 0 && /* @__PURE__ */ l(c, {
						variant: "body2",
						sx: { color: "neutral.grey5" },
						children: y("Nothing matches “{{query}}”", { query: S.trim() })
					})
				]
			}),
			k && /* @__PURE__ */ l(c, {
				variant: "caption",
				role: "status",
				sx: { color: "neutral.grey5" },
				children: y("Up to {{limit}} values", { limit: _ })
			}),
			/* @__PURE__ */ l(e, {
				size: "medium",
				variant: "primary",
				fullWidth: !0,
				onClick: () => v({
					kind: "multi",
					field: h.id,
					values: b
				}),
				children: y("Apply")
			})
		]
	});
};
export { h as OptionsEditor };
