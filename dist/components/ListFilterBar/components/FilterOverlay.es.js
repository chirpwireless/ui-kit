import { chirpPalette as e } from "../../../theme/palette.es.js";
import { CloseIcon as t } from "../../../icons/CloseIcon/index.es.js";
import { IconButton as n } from "../../IconButton/index.es.js";
import "../sizes.es.js";
import { CloseIconBox as r } from "../style.es.js";
import { useState as i } from "react";
import { Box as a, Drawer as o, Popover as s, Stack as c, useMediaQuery as l } from "@mui/material";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
import { useTranslation as f } from "react-i18next";
// src/components/ListFilterBar/components/FilterOverlay.tsx
var p = ({ anchor: p, title: m, variant: h, children: g, onClose: _ }) => {
	let { t: v } = f("uiKit", { keyPrefix: "ListFilterBar" }), y = l((e) => e.breakpoints.down("md")), [b] = i(y), x = {
		role: "dialog",
		"aria-label": m
	};
	return b ? /* @__PURE__ */ d(o, {
		open: !0,
		anchor: "bottom",
		disableRestoreFocus: !0,
		onClose: _,
		slotProps: { paper: {
			...x,
			sx: (e) => ({
				padding: e.spacing(4),
				gap: e.spacing(3),
				borderStartStartRadius: e.spacing(3),
				borderStartEndRadius: e.spacing(3)
			})
		} },
		children: [/* @__PURE__ */ u(c, {
			direction: "row",
			sx: { justifyContent: "flex-end" },
			children: /* @__PURE__ */ u(n, {
				"aria-label": v("Close"),
				onClick: _,
				sx: (e) => ({
					width: e.spacing(11),
					height: e.spacing(11),
					margin: e.spacing(-3)
				}),
				children: /* @__PURE__ */ u(r, { children: /* @__PURE__ */ u(t, {}) })
			})
		}), g]
	}) : /* @__PURE__ */ u(s, {
		open: !0,
		anchorEl: p,
		disableRestoreFocus: !0,
		onClose: _,
		anchorOrigin: {
			vertical: "bottom",
			horizontal: "left"
		},
		transformOrigin: {
			vertical: "top",
			horizontal: "left"
		},
		slotProps: { paper: {
			...x,
			sx: (t) => ({
				marginTop: t.spacing(1),
				padding: t.spacing(h === "form" ? 4 : 2),
				borderRadius: t.spacing(3),
				border: `1px solid ${e(t).borders.primary}`,
				boxShadow: e(t).elevation.selector
			})
		} },
		children: /* @__PURE__ */ u(a, {
			sx: { width: (e) => h === "form" ? e.spacing(75) : "auto" },
			children: g
		})
	});
};
export { p as FilterOverlay };
