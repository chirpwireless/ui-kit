// src/theme/tokens.ts
var e = {
	widgetNeutral: {
		secondary: "rgba(92, 92, 92, 1)",
		ternary: "rgba(166, 166, 166, 1)",
		quaternary: "rgba(228, 228, 228, 1)",
		fifth: "rgba(244, 244, 244, 1)"
	},
	elevation: {
		selector: "0 4px 4px rgba(101, 101, 101, 0.14)",
		xSmall: "0 1px 2px rgba(228, 229, 231, 0.24)"
	}
}, t = {
	...e,
	chartColors: {
		blue: "rgba(56, 77, 207, 1)",
		lightBlue: "rgba(64, 181, 201, 1)",
		air: "rgba(115, 193, 206, 1)",
		yellow: "rgba(211, 167, 59, 1)",
		lightYellow: "rgba(201, 203, 76, 1)",
		purple: "rgba(146, 90, 220, 1)"
	},
	lightShades: {
		secondary: "rgba(53, 53, 53, 1)",
		ternary: "rgba(128, 128, 128, 1)",
		quaternary: "rgba(162, 162, 162, 1)"
	}
}, n = {
	...e,
	chartColors: {
		blue: "rgba(95, 117, 255, 1)",
		lightBlue: "rgba(132, 237, 255, 1)",
		air: "rgba(200, 247, 255, 1)",
		yellow: "rgba(255, 210, 98, 1)",
		lightYellow: "rgba(253, 255, 132, 1)",
		purple: "rgba(204, 166, 255, 1)"
	},
	lightShades: {
		secondary: "rgba(235, 235, 235, 1)",
		ternary: "rgba(186, 186, 186, 1)",
		quaternary: "rgba(101, 101, 101, 1)"
	}
};
export { n as darkModeTokens, t as lightModeTokens };
