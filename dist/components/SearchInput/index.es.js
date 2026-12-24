import { chirpPalette as e } from "../../theme/palette.es.js";
import { SearchIcon as t } from "../../icons/SearchIcon/index.es.js";
import { Search as n } from "./style.es.js";
import { InputAdornment as r, useTheme as i } from "@mui/material";
import { jsx as a } from "react/jsx-runtime";
import { useTranslation as o } from "react-i18next";
// src/components/SearchInput/index.tsx
var s = ({ value: s, sx: c, placeholder: l, onChange: u, size: d = "medium", autoFocus: f, errorText: p, inputRef: m }) => {
	let h = i(), g = e(h), { t: _ } = o("uiKit", { keyPrefix: "SearchInput" });
	return /* @__PURE__ */ a(n, {
		type: "text",
		inputRef: m,
		sx: c,
		value: s,
		onChange: (e) => u(e.target.value),
		placeholder: l || _("Search by name"),
		variant: "outlined",
		size: d,
		autoFocus: f,
		error: !!p,
		helperText: p,
		slotProps: { input: { startAdornment: /* @__PURE__ */ a(r, {
			position: "start",
			sx: { color: s ? g.primaryColors.accent : h.palette.text.disabled },
			children: /* @__PURE__ */ a(t, {
				width: "16px",
				height: "16px"
			})
		}) } }
	});
};
export { s as SearchInput };
