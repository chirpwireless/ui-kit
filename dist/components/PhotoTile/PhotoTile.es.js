import { CloseIcon as e } from "../../icons/CloseIcon/index.es.js";
import { TrashIcon as t } from "../../icons/TrashIcon/index.es.js";
import { MediaImage as n } from "../MediaImage/MediaImage.es.js";
import { Corner as r, RemoveButton as i, Tile as a, Veil as o } from "./style.es.js";
import { CircularProgress as s } from "@mui/material";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
// src/components/PhotoTile/PhotoTile.tsx
var u = ({ src: u, alt: d, uploadingLabel: f, onRemove: p, removeLabel: m, sx: h }) => {
	let g = !!f;
	return /* @__PURE__ */ l(a, {
		sx: h,
		children: [
			/* @__PURE__ */ c(n, {
				src: u,
				alt: d,
				style: {
					width: "100%",
					height: "100%",
					objectFit: "cover"
				}
			}),
			g ? /* @__PURE__ */ c(o, {
				role: "status",
				"aria-label": f,
				children: /* @__PURE__ */ c(s, {
					size: 24,
					color: "inherit",
					"aria-hidden": !0
				})
			}) : null,
			p ? /* @__PURE__ */ c(r, { children: /* @__PURE__ */ c(i, {
				size: "small",
				label: m,
				isCancel: g,
				onClick: p,
				children: c(g ? e : t, { "aria-hidden": !0 })
			}) }) : null
		]
	});
};
export { u as PhotoTile };
