import { chirpPalette as e } from "../../../theme/palette.es.js";
import { CloseIcon as t } from "../../../icons/CloseIcon/index.es.js";
import { IconButton as n } from "../../IconButton/index.es.js";
import "../sizes.es.js";
import { CloseIconBox as r } from "../style.es.js";
import { Box as i, Drawer as a, Popover as o, Stack as s, useMediaQuery as c } from "@mui/material";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
import { useTranslation as d } from "react-i18next";
// src/components/ListFilterBar/components/FilterOverlay.tsx
var f = ({ anchor: f, title: p, variant: m, children: h, onClose: g }) => {
	let { t: _ } = d("uiKit", { keyPrefix: "ListFilterBar" }), v = c((e) => e.breakpoints.down("md")), y = {
		role: "dialog",
		"aria-label": p
	};
	return v ? /* @__PURE__ */ u(a, {
		open: !0,
		anchor: "bottom",
		disableRestoreFocus: !0,
		onClose: g,
		slotProps: { paper: {
			...y,
			sx: (e) => ({
				padding: e.spacing(4),
				gap: e.spacing(3),
				borderStartStartRadius: e.spacing(3),
				borderStartEndRadius: e.spacing(3)
			})
		} },
		children: [/* @__PURE__ */ l(s, {
			direction: "row",
			sx: { justifyContent: "flex-end" },
			children: /* @__PURE__ */ l(n, {
				"aria-label": _("Close"),
				onClick: g,
				children: /* @__PURE__ */ l(r, { children: /* @__PURE__ */ l(t, {}) })
			})
		}), h]
	}) : /* @__PURE__ */ l(o, {
		open: !0,
		anchorEl: f,
		disableRestoreFocus: !0,
		onClose: g,
		anchorOrigin: {
			vertical: "bottom",
			horizontal: "left"
		},
		transformOrigin: {
			vertical: "top",
			horizontal: "left"
		},
		slotProps: { paper: {
			...y,
			sx: (t) => ({
				marginTop: t.spacing(1),
				padding: t.spacing(m === "form" ? 4 : 2),
				borderRadius: t.spacing(3),
				border: `1px solid ${e(t).borders.primary}`
			})
		} },
		children: /* @__PURE__ */ l(i, {
			sx: { width: (e) => m === "form" ? e.spacing(75) : "auto" },
			children: h
		})
	});
};
export { f as FilterOverlay };
