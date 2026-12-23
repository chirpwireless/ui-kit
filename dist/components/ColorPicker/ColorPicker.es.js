import { CurrentTheme as e } from "../../styles/constants.es.js";
import { chirpPalette as t } from "../../theme/palette.es.js";
import { FIELD_LABEL_ROOM as n } from "../../styles/field.es.js";
import { InputLabel as r } from "../Select/components/InputLabel/index.es.js";
import { StackRow as i } from "../Stacks/index.es.js";
import { useState as a } from "react";
import { Box as o, FormControl as s, Popover as c, Stack as l, useTheme as u } from "@mui/material";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
// src/components/ColorPicker/ColorPicker.tsx
var p = (e) => !!e, m = {
	top: {
		vertical: "top",
		horizontal: "center"
	},
	bottom: {
		vertical: "bottom",
		horizontal: "center"
	},
	left: {
		vertical: "center",
		horizontal: "left"
	},
	right: {
		vertical: "center",
		horizontal: "right"
	}
}, h = {
	top: {
		vertical: "bottom",
		horizontal: "center"
	},
	bottom: {
		vertical: "top",
		horizontal: "center"
	},
	left: {
		vertical: "center",
		horizontal: "right"
	},
	right: {
		vertical: "center",
		horizontal: "left"
	}
}, g = (n) => {
	let r = t(n);
	return [
		n.palette.mode === e.Dark ? r.neutral.grey1 : r.neutral.white,
		n.palette.primary.main,
		r.neutral.primary,
		r.neutral.grey4,
		r.alerts.success,
		r.alerts.alert,
		r.alerts.warning,
		r.additionalColors.blue,
		r.additionalColors.lightBlue,
		r.additionalColors.purple,
		r.additionalColors.pink
	].filter(p);
}, _ = ({ value: p, onChange: _, title: v = "Color", placement: y = "top", hideTitle: b = !1, sx: x }) => {
	let S = u(), C = t(S), w = g(S), [T, E] = a(null), D = (e) => {
		E(e.currentTarget);
	}, O = () => {
		E(null);
	}, k = (e) => {
		_(e), O();
	}, A = !!T, j = S.palette.mode === e.Dark ? C.neutral.grey1 : C.neutral.white;
	return /* @__PURE__ */ f(s, {
		fullWidth: !0,
		children: [
			b ? null : /* @__PURE__ */ d(r, { label: v }),
			/* @__PURE__ */ d(l, {
				direction: "row",
				onClick: D,
				sx: {
					justifyContent: "center",
					alignItems: "center",
					width: "100%",
					minWidth: "40px",
					height: "36px",
					backgroundColor: j,
					border: `1px solid ${C.borders.primary}`,
					borderRadius: "8px",
					cursor: "pointer",
					marginTop: b ? 0 : n,
					boxSizing: "border-box",
					"&:hover": { borderColor: C.primaryColors.accent },
					...x
				},
				children: /* @__PURE__ */ d(o, { sx: {
					width: "20px",
					height: "20px",
					borderRadius: "50%",
					backgroundColor: p
				} })
			}),
			/* @__PURE__ */ d(c, {
				open: A,
				anchorEl: T,
				onClose: O,
				anchorOrigin: m[y],
				transformOrigin: h[y],
				slotProps: { paper: { sx: {
					backgroundColor: j,
					borderRadius: "8px",
					padding: "8px",
					boxShadow: S.shadows[8]
				} } },
				children: /* @__PURE__ */ d(i, {
					gap: 2,
					children: w.map((e) => /* @__PURE__ */ d(o, {
						sx: {
							width: "24px",
							height: "24px",
							borderRadius: "50%",
							backgroundColor: e,
							cursor: "pointer",
							transition: "transform 0.15s ease",
							"&:hover": { transform: "scale(1.15)" }
						},
						onClick: () => k(e)
					}, e))
				})
			})
		]
	});
};
export { _ as ColorPicker };
