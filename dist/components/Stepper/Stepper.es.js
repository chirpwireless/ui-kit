import { chirpPalette as e } from "../../theme/palette.es.js";
import { StepIcon as t } from "../../icons/StepIcon/index.es.js";
import { mergeSx as n } from "../../helpers/merge-sx.es.js";
import { Box as r, IconButton as i, Stack as a, useTheme as o } from "@mui/material";
import { jsx as s } from "react/jsx-runtime";
// src/components/Stepper/Stepper.tsx
var c = 4, l = ({ activeStep: l, handleSetStep: u, steps: d, sx: f }) => {
	let p = o(), m = e(p), h = m.primaryColors.accentLight2 ?? m.primaryColors.accentLight;
	return d?.length ? /* @__PURE__ */ s(a, {
		direction: "row",
		sx: n({
			height: "24px",
			alignItems: "center",
			justifyContent: "center",
			mb: "32px"
		}, f),
		children: d.map((e) => {
			let n = l === e ? m.primaryColors.accent : m.neutral.grey4;
			return u ? /* @__PURE__ */ s(i, {
				"aria-label": String(e),
				"aria-current": l === e ? "step" : void 0,
				sx: {
					color: n,
					width: "12px",
					height: "24px",
					borderRadius: "4px",
					padding: "0",
					"&:hover": { backgroundColor: h }
				},
				onClick: () => u(e),
				children: /* @__PURE__ */ s(t, {
					width: c,
					height: c,
					"aria-hidden": !0
				})
			}, e) : /* @__PURE__ */ s(r, {
				component: "span",
				sx: {
					display: "flex",
					color: n,
					mx: "2px"
				},
				children: /* @__PURE__ */ s(t, {
					width: c,
					height: c,
					"aria-hidden": !0
				})
			}, e);
		})
	}) : null;
};
export { l as Stepper };
