import { CurrentTheme as e } from "../../styles/constants.es.js";
import { chirpPalette as t } from "../../theme/palette.es.js";
import { Slider as n, sliderClasses as r, styled as i } from "@mui/material";
// src/components/Slider/style.ts
var a = "@media (pointer: coarse)", o = i(n)(({ theme: n }) => {
	let { primaryColors: i, neutral: o } = t(n), s = n.palette.mode === e.Dark ? o.grey1 : o.white;
	return {
		height: "4px",
		paddingBlock: "12px",
		color: i.accent,
		[a]: { paddingBlock: "20px" },
		[`& .${r.rail}`]: {
			opacity: 1,
			backgroundColor: i.accentLightHover
		},
		[`& .${r.track}`]: { border: "none" },
		[`& .${r.thumb}`]: {
			width: "16px",
			height: "16px",
			"&::before": { boxShadow: "none" },
			[`&.${r.active}`]: { boxShadow: `0 0 0 4px ${i.accentLightHover}` },
			"@media (hover: hover)": { "&:hover": { boxShadow: `0 0 0 4px ${i.accentLightHover}` } },
			[`&.${r.focusVisible}`]: {
				boxShadow: "none",
				outline: `2px solid ${i.accentHover}`,
				outlineOffset: "2px"
			}
		},
		[`& .${r.valueLabel}`]: {
			...n.typography.caption,
			top: "24px",
			padding: "8px 12px",
			borderRadius: "8px",
			background: `linear-gradient(${i.accentLight}, ${i.accentLight}), ${s}`,
			color: o.primary,
			transform: "scale(0)",
			transformOrigin: "top center",
			"&::before": { display: "none" },
			[`&.${r.valueLabelOpen}`]: { transform: "scale(1)" }
		},
		[`& .${r.mark}`]: { display: "none" },
		[`& .${r.markLabel}`]: {
			...n.typography.overline,
			top: "22px",
			color: o.grey5,
			[a]: { top: "30px" },
			"&[data-index=\"0\"]": { transform: "none" },
			"&[data-index=\"1\"]": { transform: "translateX(-100%)" }
		},
		[`&.${r.disabled}`]: {
			opacity: .5,
			color: o.grey4,
			[`& .${r.rail}`]: { backgroundColor: o.grey2 }
		}
	};
});
export { o as Slider };
