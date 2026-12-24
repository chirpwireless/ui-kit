// src/helpers/close-on-escape.ts
var e = (e) => (t, n) => {
	n === "escapeKeyDown" && e?.();
};
export { e as closeOnEscape };
