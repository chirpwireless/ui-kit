import { chirpPalette as e } from "../../theme/palette.es.js";
import { IconButton as t, styled as n } from "@mui/material";
// src/components/BaseModal/style.ts
var r = n(t)(({ theme: t }) => ({
	position: "absolute",
	top: "12px",
	left: "12px",
	color: e(t).neutral.primary,
	"&:hover": { backgroundColor: "transparent" }
}));
export { r as BackIconButton };
