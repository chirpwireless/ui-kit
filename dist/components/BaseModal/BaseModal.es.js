import { chirpPalette as e } from "../../theme/palette.es.js";
import { BackIcon as t } from "../../icons/BackIcon/index.es.js";
import { CloseIcon as n } from "../../icons/CloseIcon/index.es.js";
import { Button as r } from "../Button/Button.es.js";
import { closeOnEscape as i } from "../../helpers/close-on-escape.es.js";
import { ConfirmationDialog as a } from "../ConfirmationDialog/ConfirmationDialog.es.js";
import { Stepper as o } from "../Stepper/Stepper.es.js";
import { Action as s, BackIconButton as c, CloseIconButton as l, StyledDialog as u, Title as d, Wrapper as f } from "./style.es.js";
import { useState as p } from "react";
import { Box as m, CircularProgress as h, Typography as g, useTheme as _ } from "@mui/material";
import { jsx as v, jsxs as y } from "react/jsx-runtime";
import { useTranslation as b } from "react-i18next";
// src/components/BaseModal/BaseModal.tsx
var x = ({ title: x, subtitle: S, primaryButtonText: C, secondaryButtonText: w, onPrimaryAction: T, onSecondaryAction: E, children: D, customMaxWidth: O = "650px", disabledPrimaryButton: k = !1, isLoading: A, hasUnsavedInput: j = !1, activeStep: M, steps: N, onClose: P, onBack: F, ...I }) => {
	let { t: L } = b("uiKit"), R = _(), z = e(R), [B, V] = p(!1), H = P ?? E, U = () => j ? V(!0) : H?.(), W = () => {
		V(!1), H?.();
	};
	return /* @__PURE__ */ y(u, {
		customWidth: O,
		slotProps: { backdrop: { sx: {
			backdropFilter: "blur(8px)",
			background: `${z.borders.primary}`
		} } },
		...I,
		onClose: i(H && !A ? U : void 0),
		children: [
			F && N?.length && M !== N[0] && /* @__PURE__ */ v(c, {
				onClick: F,
				children: /* @__PURE__ */ v(t, {})
			}),
			P && /* @__PURE__ */ v(l, {
				onClick: U,
				children: /* @__PURE__ */ v(n, {})
			}),
			/* @__PURE__ */ y(f, { children: [
				/* @__PURE__ */ y(d, { children: [
					M && N && /* @__PURE__ */ v(o, {
						activeStep: M,
						steps: N,
						sx: { marginBottom: 2 }
					}),
					/* @__PURE__ */ v(g, {
						variant: "subtitle1",
						color: "neutral.primary",
						children: x
					}),
					S && /* @__PURE__ */ v(g, {
						variant: "caption",
						color: "neutral.grey4",
						children: S
					})
				] }),
				D,
				/* @__PURE__ */ y(s, { children: [E && /* @__PURE__ */ v(r, {
					size: "medium",
					variant: "secondary",
					onClick: E,
					children: w || L("Cancel")
				}), /* @__PURE__ */ y(r, {
					size: "medium",
					variant: "primary",
					fullWidth: !0,
					onClick: T,
					disabled: k || A,
					children: [/* @__PURE__ */ v(m, {
						sx: {
							width: "12px",
							marginLeft: "-12px",
							marginRight: "6px"
						},
						children: A && /* @__PURE__ */ v(h, {
							size: 12,
							sx: { color: "neutral.white" }
						})
					}), C || L("Confirm")]
				})] })
			] }),
			B ? /* @__PURE__ */ v(a, {
				isOpen: !0,
				title: L("Leave without saving changes?"),
				subTitle: L("What you entered here will be lost."),
				confirmButtonText: L("Leave"),
				cancelButtonText: L("Back"),
				onConfirm: W,
				onCancel: () => V(!1)
			}) : null
		]
	});
};
export { x as BaseModal };
