import { chirpPalette as e } from "../../theme/palette.es.js";
import { Box as t, IconButton as n, styled as r } from "@mui/material";
// src/components/BaseModal/style.ts
var i = r(t)(() => ({ position: "relative" })), a = r(n)(({ theme: t }) => ({
	position: "absolute",
	top: "50%",
	left: "-10px",
	transform: "translateY(-50%)",
	color: e(t).neutral.primary,
	"&:hover": { backgroundColor: "transparent" }
}));
export { a as BackIconButton, i as Steps };
