import { CheckCircleOutlinedIcon as e } from "../../icons/CheckCircleOutlinedIcon/index.es.js";
import { TrashIcon as t } from "../../icons/TrashIcon/index.es.js";
import { DiamondGlyph as n, NoEntryGlyph as r } from "./glyphs.es.js";
import { Halo as i } from "./style.es.js";
import { jsx as a } from "react/jsx-runtime";
// src/components/StatusIcon/StatusIcon.tsx
var o = {
	accent: /* @__PURE__ */ a(e, {}),
	success: /* @__PURE__ */ a(e, {}),
	warning: /* @__PURE__ */ a(n, {}),
	delete: /* @__PURE__ */ a(t, {
		width: 40,
		height: 40
	}),
	refused: /* @__PURE__ */ a(r, {})
}, s = ({ type: e, children: t, sx: n }) => /* @__PURE__ */ a(i, {
	type: e,
	"aria-hidden": !0,
	sx: n,
	children: t ?? o[e]
});
export { s as StatusIcon };
