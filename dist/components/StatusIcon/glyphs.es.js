import { jsx as e, jsxs as t } from "react/jsx-runtime";
// src/components/StatusIcon/glyphs.tsx
var n = {
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	vectorEffect: "non-scaling-stroke"
}, r = (r) => /* @__PURE__ */ t("svg", {
	width: "24",
	height: "24",
	viewBox: "0 0 24 24",
	fill: "none",
	overflow: "visible",
	...r,
	children: [
		/* @__PURE__ */ e("path", {
			d: "M9.36 1.09 1.09 9.36C-.36 10.82-.36 13.18 1.09 14.64L9.36 22.91C10.82 24.36 13.18 24.36 14.64 22.91L22.91 14.64C24.36 13.18 24.36 10.82 22.91 9.36L14.64 1.09C13.18-.36 10.82-.36 9.36 1.09Z",
			...n
		}),
		/* @__PURE__ */ e("circle", {
			cx: "12",
			cy: "16",
			r: "1",
			fill: "currentColor"
		}),
		/* @__PURE__ */ e("path", {
			d: "M12 6.29V12",
			...n
		})
	]
}), i = (r) => /* @__PURE__ */ t("svg", {
	width: "40",
	height: "40",
	viewBox: "0 0 20 20",
	fill: "none",
	...r,
	children: [/* @__PURE__ */ e("circle", {
		cx: "10",
		cy: "10",
		r: "7.5",
		...n
	}), /* @__PURE__ */ e("path", {
		d: "M6.5 10H13.5",
		...n
	})]
});
export { r as DiamondGlyph, i as NoEntryGlyph };
