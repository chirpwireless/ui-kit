import { useLayoutEffect as e, useState as t } from "react";
// src/components/Table/hooks/usePageScroller.ts
var n = /auto|scroll/, r = (e) => n.test(getComputedStyle(e).overflowY) && e.scrollHeight > e.clientHeight + 1, i = (e) => {
	for (let t = e.parentElement; t && t !== document.body; t = t.parentElement) if (r(t)) return t;
	return null;
}, a = (e, t) => {
	let { top: n } = e.getBoundingClientRect();
	return Math.round(t ? n - t.getBoundingClientRect().top - t.clientTop + t.scrollTop : n + window.scrollY);
}, o = (n, r) => {
	let [o, s] = t({ offsetTop: 0 });
	return e(() => {
		let e = n.current;
		if (!e || !r) return;
		let t = o.scroller?.contains(e) ? o.scroller : i(e), c = a(e, t);
		(t !== o.scroller || c !== o.offsetTop) && s({
			scroller: t,
			offsetTop: c
		});
	}), o;
};
export { o as usePageScroller };
