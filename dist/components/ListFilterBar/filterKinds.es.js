import { OptionsEditor as e } from "./components/OptionsEditor.es.js";
// src/components/ListFilterBar/filterKinds.ts
var t = 2, n = (e) => {
	let n = e.slice(0, t).join(", "), r = e.length - t;
	return r > 0 ? `${n} +${r}` : n;
}, r = {
	Editor: e,
	isEmpty: ({ values: e }) => e.length === 0,
	isUnavailable: ({ values: e, unavailable: t = [] }) => e.length > 0 && e.every((e) => t.includes(e)),
	describe: (e, { label: t, options: i }, a) => {
		let { values: o, unavailable: s = [] } = e, c = a("{{label}} is", { label: t });
		if (r.isUnavailable(e)) return {
			lead: c,
			value: a("not available")
		};
		if (!i) return { lead: c };
		let l = new Map(i.map((e) => [e.value, e.label])), u = o.filter((e) => !s.includes(e)).map((e) => l.get(e) ?? e), d = o.length - u.length;
		return {
			lead: c,
			value: d > 0 ? `${n(u)}, ${a("{{count}} not available", { count: d })}` : n(u)
		};
	}
}, i = { multi: r };
export { i as FILTER_KINDS };
