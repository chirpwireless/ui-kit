import { CloseIcon as e } from "../../icons/CloseIcon/index.es.js";
import { TrashIcon as t } from "../../icons/TrashIcon/index.es.js";
import { MediaImage as n } from "../MediaImage/MediaImage.es.js";
import { Spoken as r } from "../../styles/spoken.es.js";
import { Corner as i, Picture as a, RemoveButton as o, Tile as s, Veil as c } from "./style.es.js";
import { CircularProgress as l } from "@mui/material";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
// src/components/PhotoTile/PhotoTile.tsx
var f = ({ src: f, alt: p, uploadingLabel: m, onRemove: h, removeLabel: g, sx: _ }) => {
	let v = !!m;
	return /* @__PURE__ */ d(s, {
		sx: _,
		children: [
			/* @__PURE__ */ u(a, { children: /* @__PURE__ */ u(n, {
				src: f,
				alt: p,
				style: {
					width: "100%",
					height: "100%",
					objectFit: "cover"
				}
			}) }),
			v ? /* @__PURE__ */ d(c, {
				role: "status",
				children: [/* @__PURE__ */ u(r, { children: m }), /* @__PURE__ */ u(l, {
					size: 24,
					color: "inherit",
					"aria-hidden": !0
				})]
			}) : null,
			h ? /* @__PURE__ */ u(i, { children: /* @__PURE__ */ u(o, {
				size: "small",
				label: g,
				isCancel: v,
				onClick: h,
				children: u(v ? e : t, { "aria-hidden": !0 })
			}) }) : null
		]
	});
};
export { f as PhotoTile };
