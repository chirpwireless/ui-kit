import { useMemo as e } from "react";
// src/components/Table/hooks/useVirtualTableRows.ts
var t = ({ allRows: t, virtualRows: n, totalSize: r, estimateSize: i, scrollMargin: a = 0, measureRef: o, rowSx: s }) => {
	let c = n.length ? n[n.length - 1].end - n[0].start : 0, l = Math.max(r - c, 0), u = e(() => {
		let e = n.length ? n[0].start - a : 0;
		return n.map((n) => {
			let r = t[n.index], a = {
				height: `${i}px`,
				transform: `translateY(${e}px)`
			}, c = s?.(r);
			return {
				...r,
				sx: {
					...a,
					...c || {}
				},
				virtualIndex: n.index,
				measureRef: o
			};
		});
	}, [
		n,
		t,
		s,
		i,
		o,
		a
	]);
	return {
		rows: u,
		spacerSize: u.length ? l : void 0
	};
};
export { t as useVirtualTableRows };
