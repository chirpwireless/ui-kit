import { Table as e } from "./components/Table/index.es.js";
import { useReactTable as t } from "./hooks/useReactTable.es.js";
import { useVirtualTableRows as n } from "./hooks/useVirtualTableRows.es.js";
import "./TableVirtualizedInfinite.es.js";
import { usePageScroller as r } from "./hooks/usePageScroller.es.js";
import { useEffect as i, useRef as a } from "react";
import { Box as o } from "@mui/material";
import { jsx as s } from "react/jsx-runtime";
import { useVirtualizer as c, useWindowVirtualizer as l } from "@tanstack/react-virtual";
// src/components/Table/TableVirtualizedPage.tsx
var u = 5, d = ({ data: d, columns: f, sx: p = {}, isLoading: m, enableSorting: h, defaultSorting: g, expandedRowIndex: _, hasNextPage: v, estimateSize: y = 60, initialRowId: b, onBottomReached: x, onRowClick: S, renderEmptyBlock: C, renderExpandableBlock: w, rowSx: T }) => {
	let E = a(null), { table: D, rows: O } = t({
		data: d,
		columns: f,
		enableSorting: h,
		defaultSorting: g
	}), { scroller: k, offsetTop: A } = r(E, O.length > 0), j = {
		count: O.length,
		estimateSize: () => y,
		getItemKey: (e) => O[e].id,
		overscan: u,
		scrollMargin: A
	}, M = l({
		...j,
		enabled: k === null
	}), N = c({
		...j,
		enabled: !!k,
		getScrollElement: () => k ?? null,
		initialOffset: () => k?.scrollTop ?? 0
	}), P = k ? N : M, F = P.getVirtualItems(), { rows: I, spacerSize: L } = n({
		allRows: O,
		virtualRows: F,
		totalSize: P.getTotalSize(),
		estimateSize: y,
		scrollMargin: A,
		measureRef: P.measureElement,
		rowSx: T
	}), R = F.length > 0 && F[F.length - 1].index === O.length - 1 && v && !m ? O.length : 0, z = a(x), B = k !== void 0, V = B && O.length > 0, H = b ? O.findIndex(({ id: e }) => e === b) : -1, U = a(!1), W = O.length > 0 && !!S;
	return i(() => {
		z.current = x;
	}), i(() => {
		R > 0 && z.current?.();
	}, [R]), i(() => {
		V && !U.current && (U.current = !0, H >= 0 && P.scrollToIndex(H, { align: "center" }));
	}, [
		V,
		H,
		P
	]), /* @__PURE__ */ s(o, {
		ref: E,
		sx: {
			width: "100%",
			minHeight: B ? void 0 : `${O.length * y}px`
		},
		children: /* @__PURE__ */ s(e, {
			table: D,
			rows: I,
			spacerSize: L,
			sx: {
				...p,
				height: "auto",
				cursor: W ? "pointer" : "default"
			},
			isLoading: m,
			enableSorting: h,
			expandedRowIndex: _,
			onRowClick: S,
			renderEmptyBlock: C,
			renderExpandableBlock: w
		})
	});
};
export { d as TableVirtualizedPage };
