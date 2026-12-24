import { PlusIcon as e } from "../../icons/PlusIcon/index.es.js";
import { Button as t } from "../Button/Button.es.js";
import { SearchInput as n } from "../SearchInput/index.es.js";
import { Tooltip as r } from "../Tooltip/Tooltip.es.js";
import { FilterItem as i } from "../FilterItem/index.es.js";
import "./sizes.es.js";
import { SmallIcon as a } from "./style.es.js";
import { FieldMenu as o } from "./components/FieldMenu.es.js";
import { FilterOverlay as s } from "./components/FilterOverlay.es.js";
import { FilterPhrase as c } from "./components/FilterPhrase.es.js";
import { FILTER_KINDS as l } from "./filterKinds.es.js";
import { isSearchTooLong as u } from "./searchLength.es.js";
import { useRef as d, useState as f } from "react";
import { Box as p, Stack as m, Typography as h } from "@mui/material";
import { jsx as g, jsxs as _ } from "react/jsx-runtime";
import { useTranslation as v } from "react-i18next";
import { flushSync as y } from "react-dom";
// src/components/ListFilterBar/ListFilterBar.tsx
var b = [], x = [], S = ({ search: S, searchPlaceholder: C, searchMaxLength: w, chips: T = b, activeChips: E = x, fields: D, applied: O, maxValues: k, onSearchChange: A, onChipToggle: j, onAppliedChange: M, onClear: N }) => {
	let { t: P, i18n: F } = v("uiKit", { keyPrefix: "ListFilterBar" }), I = d(null), [L, R] = f(null), z = O.length > 0, B = z || E.length > 0 || S.trim() !== "", V = D.find(({ id: e }) => e === L?.field), H = u(S, w) ? P("Too long, not applied (up to {{limit}} characters)", { limit: w }) : void 0, U = (e) => {
		y(() => R(null)), e?.focus();
	}, W = (e) => {
		let t = O.filter(({ field: t }) => t !== e.field);
		if (l[e.kind].isEmpty(e)) {
			U(I.current), M(t);
			return;
		}
		let n = t.length < O.length;
		U(L?.opener), M(n ? O.map((t) => t.field === e.field ? e : t) : [...O, e]);
	}, G = (e) => {
		I.current?.focus(), M(O.filter((t) => t.field !== e));
	}, K = () => {
		I.current?.focus(), N();
	}, q = V && l[V.kind].Editor;
	return /* @__PURE__ */ _(m, {
		direction: "row",
		sx: {
			flexWrap: "wrap",
			alignItems: "center",
			gap: 2
		},
		children: [
			/* @__PURE__ */ _(m, {
				direction: "row",
				sx: {
					flexWrap: "wrap",
					alignItems: "center",
					gap: 2,
					flexBasis: {
						xs: "100%",
						md: z ? "100%" : "auto"
					}
				},
				children: [/* @__PURE__ */ g(n, {
					size: "small",
					value: S,
					onChange: A,
					placeholder: C,
					errorText: H,
					sx: { width: {
						xs: "100%",
						md: (e) => e.spacing(70)
					} }
				}), T.length > 0 && /* @__PURE__ */ g(m, {
					role: "group",
					"aria-label": P("Quick filters"),
					direction: "row",
					sx: {
						flexWrap: "wrap",
						gap: 2
					},
					children: T.map(({ id: e, label: t, count: n, hint: a }) => /* @__PURE__ */ g(r, {
						title: a ?? "",
						describeChild: !0,
						children: /* @__PURE__ */ g(i, {
							label: t,
							checked: E.includes(e),
							onChange: () => j?.(e),
							endAdornmentText: n === void 0 ? void 0 : new Intl.NumberFormat(F.language).format(n)
						})
					}, e))
				})]
			}),
			z && /* @__PURE__ */ g(p, {
				role: "group",
				"aria-label": P("Applied filters"),
				sx: { display: "contents" },
				children: O.map((e) => {
					let t = D.find(({ id: t }) => t === e.field);
					if (!t) return null;
					let n = l[e.kind];
					return /* @__PURE__ */ g(c, {
						text: n.describe(e, t, P),
						isUnavailable: n.isUnavailable(e),
						onEdit: ({ currentTarget: t }) => R({
							opener: t,
							field: e.field
						}),
						onRemove: () => G(e.field)
					}, e.field);
				})
			}),
			D.length > 0 && /* @__PURE__ */ _(t, {
				ref: I,
				size: "small",
				variant: "outlined",
				"aria-haspopup": "dialog",
				sx: {
					gap: 1,
					flex: "none"
				},
				onClick: ({ currentTarget: e }) => R({ opener: e }),
				children: [/* @__PURE__ */ g(a, {
					"aria-hidden": !0,
					children: /* @__PURE__ */ g(e, {})
				}), P("Add filter")]
			}),
			B && /* @__PURE__ */ g(t, {
				size: "small",
				variant: "text",
				sx: { flex: "none" },
				onClick: K,
				children: /* @__PURE__ */ g(h, {
					variant: "inherit",
					color: "neutral.primary",
					children: P("Clear filters")
				})
			}),
			L && /* @__PURE__ */ g(s, {
				anchor: L.opener,
				title: V?.label ?? P("Add filter"),
				variant: V ? "form" : "menu",
				onClose: () => U(L.opener),
				children: V && q ? /* @__PURE__ */ g(q, {
					field: V,
					current: O.find(({ field: e }) => e === V.id),
					maxValues: k,
					onApply: W
				}, V.id) : /* @__PURE__ */ g(o, {
					fields: D,
					applied: O,
					onPick: (e) => R({
						opener: L.opener,
						field: e
					})
				})
			})
		]
	});
};
export { S as ListFilterBar };
