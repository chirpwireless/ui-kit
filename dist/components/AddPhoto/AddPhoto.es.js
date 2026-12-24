import { PhotoPlusIcon as e } from "../../icons/PhotoPlusIcon/index.es.js";
import { WarningTriangleIcon as t } from "../../icons/WarningTriangleIcon.es.js";
import { Tooltip as n } from "../Tooltip/Tooltip.es.js";
import { Spoken as r } from "../../styles/spoken.es.js";
import { Zone as i } from "./style.es.js";
import { useId as a } from "react";
import { Typography as o } from "@mui/material";
import { Fragment as s, jsx as c, jsxs as l } from "react/jsx-runtime";
import { useDropzone as u } from "react-dropzone";
// src/components/AddPhoto/AddPhoto.tsx
var d = {
	"image/png": [".png"],
	"image/jpeg": [".jpg", ".jpeg"]
}, f = ({ title: f, onFiles: p, onRefuse: m, hint: h, action: g, error: _, isCompact: v = !1, isMultiple: y = !1, disabled: b = !1, sx: x }) => {
	let S = a(), { getRootProps: C, getInputProps: w, isDragActive: T } = u({
		accept: d,
		multiple: y,
		disabled: b,
		noKeyboard: !0,
		onDrop: (e, t) => {
			e.length && p(e), t.length && m?.(t.map(({ file: e }) => e));
		}
	}), E = v && _ ? t : e, D = /* @__PURE__ */ l(i, {
		...C({ role: "button" }),
		disableRipple: !0,
		disabled: b,
		"aria-label": v ? f : void 0,
		"aria-describedby": _ ? S : void 0,
		isCompact: v,
		isOver: T,
		hasError: !!_,
		sx: x,
		children: [/* @__PURE__ */ c(E, { "aria-hidden": !0 }), v ? null : /* @__PURE__ */ l(s, { children: [
			/* @__PURE__ */ c(o, {
				component: "span",
				variant: "body1",
				sx: { color: "neutral.primary" },
				children: f
			}),
			h ? /* @__PURE__ */ c(o, {
				component: "span",
				variant: "caption",
				children: h
			}) : null,
			g ? /* @__PURE__ */ c(o, {
				component: "span",
				variant: "caption",
				children: g
			}) : null,
			_ ? /* @__PURE__ */ c(o, {
				"aria-hidden": !0,
				component: "span",
				variant: "caption",
				sx: { color: "alerts.alertText" },
				children: _
			}) : null
		] })]
	});
	return /* @__PURE__ */ l(s, { children: [
		/* @__PURE__ */ c("input", { ...w({ style: { display: "none" } }) }),
		_ ? /* @__PURE__ */ c(r, {
			id: S,
			role: "alert",
			children: _
		}) : null,
		v ? /* @__PURE__ */ c(n, {
			title: _ ?? f,
			children: D
		}) : D
	] });
};
export { f as AddPhoto };
