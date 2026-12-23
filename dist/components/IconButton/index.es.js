import { chirpPalette as e } from "../../theme/palette.es.js";
import { IconButton as t, styled as n } from "@mui/material";
// src/components/IconButton/index.ts
var r = n(t)(({ theme: t, color: n }) => ({
	color: n === "error" ? e(t).alerts.alertText : e(t).neutral.primary,
	padding: 0,
	"&:hover": { backgroundColor: "transparent" }
}));
export { r as IconButton };
