import { CloseIcon as e } from "../../../icons/CloseIcon/index.es.js";
import { IconButton as t } from "../../IconButton/index.es.js";
import "../sizes.es.js";
import { Phrase as n, SmallIcon as r } from "../style.es.js";
import { Skeleton as i } from "../../Skeleton/Skeleton.es.js";
import { ButtonBase as a, Typography as o } from "@mui/material";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
import { useTranslation as l } from "react-i18next";
// src/components/ListFilterBar/components/FilterPhrase.tsx
var u = ({ text: { lead: u, value: d }, isUnavailable: f, onEdit: p, onRemove: m }) => {
	let { t: h } = l("uiKit", { keyPrefix: "ListFilterBar" }), g = d === void 0 ? u : `${u} ${d}`;
	return /* @__PURE__ */ c(n, {
		isUnavailable: f,
		children: [/* @__PURE__ */ s(a, {
			title: g,
			"aria-haspopup": "dialog",
			onClick: p,
			sx: {
				minWidth: 0,
				alignSelf: "stretch",
				paddingInlineStart: 2,
				paddingInlineEnd: 1
			},
			children: /* @__PURE__ */ c(o, {
				variant: "caption",
				component: "bdi",
				noWrap: !0,
				sx: { color: "neutral.primary" },
				children: [/* @__PURE__ */ c(o, {
					variant: "inherit",
					component: "span",
					sx: { color: "neutral.grey5" },
					children: [u, " "]
				}), d === void 0 ? /* @__PURE__ */ s(i, { sx: {
					display: "inline-block",
					verticalAlign: "middle",
					width: (e) => e.spacing(16),
					height: (e) => e.spacing(3)
				} }) : /* @__PURE__ */ s("b", { children: d })]
			})
		}), /* @__PURE__ */ s(t, {
			"aria-label": h("Remove filter {{text}}", { text: g }),
			onClick: m,
			sx: {
				color: "neutral.grey5",
				alignSelf: "stretch",
				flex: "none",
				width: (e) => e.spacing(7)
			},
			children: /* @__PURE__ */ s(r, { children: /* @__PURE__ */ s(e, {}) })
		})]
	});
};
export { u as FilterPhrase };
