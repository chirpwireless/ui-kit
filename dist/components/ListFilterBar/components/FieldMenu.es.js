import { FieldMenuItem as e } from "../style.es.js";
import { MenuList as t, Typography as n } from "@mui/material";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
import { useTranslation as a } from "react-i18next";
// src/components/ListFilterBar/components/FieldMenu.tsx
var o = ({ fields: o, applied: s, onPick: c }) => {
	let { t: l } = a("uiKit", { keyPrefix: "ListFilterBar" }), u = new Set(s.map(({ field: e }) => e));
	return /* @__PURE__ */ r(t, {
		"aria-label": l("Add filter"),
		autoFocusItem: !0,
		disablePadding: !0,
		children: o.map(({ id: t, label: a }) => /* @__PURE__ */ i(e, {
			onClick: () => c(t),
			children: [/* @__PURE__ */ r(n, {
				variant: "body1",
				sx: { color: "neutral.primary" },
				children: a
			}), u.has(t) && /* @__PURE__ */ r(n, {
				variant: "caption",
				sx: { color: "neutral.grey5" },
				children: l("Applied")
			})]
		}, t))
	});
};
export { o as FieldMenu };
