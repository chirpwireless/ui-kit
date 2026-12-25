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
import { Fragment as d, useId as f, useRef as p, useState as m } from "react";
import { Box as h, Stack as g, Typography as _ } from "@mui/material";
import { jsx as v, jsxs as y } from "react/jsx-runtime";
import { useTranslation as b } from "react-i18next";
import { flushSync as x } from "react-dom";
// src/components/ListFilterBar/ListFilterBar.tsx
var S = [], C = [], w = ({ search: w, searchPlaceholder: T, searchMaxLength: E, chips: D = S, activeChips: O = C, fields: k, applied: A, maxValues: j, onSearchChange: M, onChipToggle: N, onAppliedChange: P, onClear: F }) => {
	let { t: I, i18n: L } = b("uiKit", { keyPrefix: "ListFilterBar" }), R = p(null), z = p(null), B = f(), [V, H] = m(null), U = A.length > 0, W = U || O.length > 0 || w.trim() !== "", G = k.find(({ id: e }) => e === V?.field), K = u(w, E) ? I("Too long, not applied (up to {{limit}} characters)", { limit: E }) : void 0, q = (e) => {
		x(() => H(null)), e?.focus();
	}, J = (e) => {
		let t = A.filter(({ field: t }) => t !== e.field);
		if (l[e.kind].isEmpty(e)) {
			q(z.current), P(t);
			return;
		}
		let n = t.length < A.length;
		q(V?.opener), P(n ? A.map((t) => t.field === e.field ? e : t) : [...A, e]);
	}, Y = (e) => {
		z.current?.focus(), P(A.filter((t) => t.field !== e));
	}, X = () => {
		(z.current ?? R.current)?.focus(), F();
	}, Z = G && l[G.kind].Editor;
	return /* @__PURE__ */ y(g, {
		direction: "row",
		sx: {
			flexWrap: "wrap",
			alignItems: "center",
			gap: 2
		},
		children: [
			/* @__PURE__ */ y(g, {
				direction: "row",
				sx: {
					flexWrap: "wrap",
					alignItems: "center",
					gap: 2,
					flexBasis: {
						xs: "100%",
						md: U ? "100%" : "auto"
					}
				},
				children: [/* @__PURE__ */ v(n, {
					inputRef: R,
					size: "small",
					value: w,
					onChange: M,
					placeholder: T,
					errorText: K,
					sx: (e) => ({ width: {
						xs: "100%",
						md: e.spacing(70)
					} })
				}), D.length > 0 && /* @__PURE__ */ v(g, {
					role: "group",
					"aria-label": I("Quick filters"),
					direction: "row",
					sx: {
						flexWrap: "wrap",
						gap: 2
					},
					children: D.map(({ id: e, label: t, count: n, hint: a }) => /* @__PURE__ */ y(d, { children: [/* @__PURE__ */ v(r, {
						title: a ?? "",
						describeChild: !0,
						placement: "top",
						disableInteractive: !0,
						children: /* @__PURE__ */ v(i, {
							label: t,
							checked: O.includes(e),
							"aria-describedby": a && `${B}-${e}`,
							onChange: () => N?.(e),
							endAdornmentText: n === void 0 ? void 0 : new Intl.NumberFormat(L.language).format(n)
						})
					}), a && /* @__PURE__ */ v("span", {
						hidden: !0,
						id: `${B}-${e}`,
						children: a
					})] }, e))
				})]
			}),
			U && /* @__PURE__ */ v(h, {
				role: "group",
				"aria-label": I("Applied filters"),
				sx: { display: "contents" },
				children: A.map((e) => {
					let t = k.find(({ id: t }) => t === e.field);
					if (!t) return null;
					let n = l[e.kind];
					return /* @__PURE__ */ v(c, {
						text: n.describe(e, t, I),
						isUnavailable: n.isUnavailable(e),
						onEdit: ({ currentTarget: t }) => H({
							opener: t,
							field: e.field
						}),
						onRemove: () => Y(e.field)
					}, e.field);
				})
			}),
			k.length > 0 && /* @__PURE__ */ y(t, {
				ref: z,
				size: "small",
				variant: "outlined",
				"aria-haspopup": "dialog",
				sx: {
					gap: 1,
					flex: "none"
				},
				onClick: ({ currentTarget: e }) => H({ opener: e }),
				children: [/* @__PURE__ */ v(a, {
					"aria-hidden": !0,
					children: /* @__PURE__ */ v(e, {})
				}), I("Add filter")]
			}),
			W && /* @__PURE__ */ v(t, {
				size: "small",
				variant: "text",
				sx: { flex: "none" },
				onClick: X,
				children: /* @__PURE__ */ v(_, {
					variant: "inherit",
					sx: { color: "neutral.primary" },
					children: I("Clear filters")
				})
			}),
			V && /* @__PURE__ */ v(s, {
				anchor: V.opener,
				title: G?.label ?? I("Add filter"),
				variant: G ? "form" : "menu",
				onClose: () => q(V.opener),
				children: G && Z ? /* @__PURE__ */ v(Z, {
					field: G,
					current: A.find(({ field: e }) => e === G.id),
					maxValues: j,
					onApply: J
				}, G.id) : /* @__PURE__ */ v(o, {
					fields: k,
					applied: A,
					onPick: (e) => H({
						opener: V.opener,
						field: e
					})
				})
			})
		]
	});
};
export { w as ListFilterBar };
