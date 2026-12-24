import { PhotoPlusIcon as e } from "../../icons/PhotoPlusIcon/index.es.js";
import { WarningTriangleIcon as t } from "../../icons/WarningTriangleIcon.es.js";
import { Tooltip as n } from "../Tooltip/Tooltip.es.js";
import { SpokenError as r, Zone as i } from "./style.es.js";
import { useId as a } from "react";
import { Typography as o } from "@mui/material";
import { Fragment as s, jsx as c, jsxs as l } from "react/jsx-runtime";
import { useDropzone as u } from "react-dropzone";
// src/components/AddPhoto/AddPhoto.tsx
var d = {
	"image/png": [".png"],
	"image/jpeg": [".jpg", ".jpeg"]
}, f = (e) => e.preventDefault(), p = ({ title: p, onFiles: m, onRefuse: h, hint: g, action: _, error: v, isCompact: y = !1, isMultiple: b = !1, disabled: x = !1, sx: S }) => {
	let C = a(), { getRootProps: w, getInputProps: T, isDragActive: E, isDragReject: D } = u({
		accept: d,
		multiple: b,
		disabled: x,
		noKeyboard: !0,
		onDropAccepted: m,
		onDropRejected: (e) => h?.(e.map(({ file: e }) => e))
	}), O = y && v ? t : e, k = /* @__PURE__ */ l(i, {
		...w({ role: void 0 }),
		...x && {
			onDragOver: f,
			onDrop: f
		},
		disableRipple: !0,
		disabled: x,
		"aria-label": y ? p : void 0,
		"aria-describedby": v ? C : void 0,
		isCompact: y,
		isOver: E && !D,
		hasError: !!v,
		sx: S,
		children: [/* @__PURE__ */ c(O, { "aria-hidden": !0 }), y ? null : /* @__PURE__ */ l(s, { children: [
			/* @__PURE__ */ c(o, {
				component: "span",
				variant: "body1",
				sx: { color: "neutral.primary" },
				children: p
			}),
			g ? /* @__PURE__ */ c(o, {
				component: "span",
				variant: "caption",
				children: g
			}) : null,
			_ ? /* @__PURE__ */ c(o, {
				component: "span",
				variant: "caption",
				children: _
			}) : null,
			v ? /* @__PURE__ */ c(o, {
				"aria-hidden": !0,
				component: "span",
				variant: "caption",
				sx: { color: "alerts.alertText" },
				children: v
			}) : null
		] })]
	});
	return /* @__PURE__ */ l(s, { children: [
		/* @__PURE__ */ c("input", { ...T({ style: { display: "none" } }) }),
		v ? /* @__PURE__ */ c(r, {
			id: C,
			role: "alert",
			children: v
		}) : null,
		y ? /* @__PURE__ */ c(n, {
			title: v ?? p,
			children: k
		}) : k
	] });
};
export { p as AddPhoto };
