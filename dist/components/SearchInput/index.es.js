import { SearchIcon as e } from "../../icons/SearchIcon/index.es.js";
import { Search as t } from "./style.es.js";
import { InputAdornment as n } from "@mui/material";
import { jsx as r } from "react/jsx-runtime";
import { useTranslation as i } from "react-i18next";
// src/components/SearchInput/index.tsx
var a = ({ value: a, sx: o, placeholder: s, onChange: c, size: l = "medium", autoFocus: u, errorText: d, inputRef: f }) => {
	let { t: p } = i("uiKit", { keyPrefix: "SearchInput" });
	return /* @__PURE__ */ r(t, {
		type: "text",
		inputRef: f,
		sx: o,
		value: a,
		onChange: (e) => c(e.target.value),
		placeholder: s || p("Search by name"),
		variant: "outlined",
		size: l,
		autoFocus: u,
		error: !!d,
		helperText: d,
		slotProps: { input: { startAdornment: /* @__PURE__ */ r(n, {
			position: "start",
			children: /* @__PURE__ */ r(e, {
				width: "16px",
				height: "16px"
			})
		}) } }
	});
};
export { a as SearchInput };
