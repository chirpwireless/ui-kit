import { Table as e } from "./components/Table/index.es.js";
import { useReactTable as t } from "./hooks/useReactTable.es.js";
import { useDebounceCallback as n } from "../../hooks/use-debounce-callback.es.js";
import { useVirtualTableRows as r } from "./hooks/useVirtualTableRows.es.js";
import { useCallback as i, useEffect as a, useRef as o } from "react";
import { Box as s } from "@mui/material";
import { jsx as c } from "react/jsx-runtime";
import { useVirtualizer as l } from "@tanstack/react-virtual";
// src/components/Table/TableVirtualizedInfinite.tsx
var u = 60, d = ({ data: u, columns: d, sx: f = {}, isLoading: p, enableSorting: m, defaultSorting: h, expandedRowIndex: g, hasNextPage: _, estimateSize: v = 60, onBottomReached: y, onRowClick: b, renderEmptyBlock: x, renderExpandableBlock: S, rowSx: C }) => {
	let w = o(null), T = n(y, 300), { table: E, rows: D } = t({
		data: u,
		columns: d,
		enableSorting: m,
		defaultSorting: h
	}), O = l({
		count: D.length,
		estimateSize: () => v,
		getScrollElement: () => w?.current ?? null,
		overscan: 5
	}), { rows: k, spacerSize: A } = r({
		allRows: D,
		virtualRows: O.getVirtualItems(),
		totalSize: O.getTotalSize(),
		estimateSize: v,
		measureRef: O.measureElement,
		rowSx: C
	}), j = i((e) => {
		if (!e || p || !_) return;
		let { scrollHeight: t, scrollTop: n, clientHeight: r } = e;
		(t - n - r < r * .3 || t <= r) && T?.();
	}, [
		T,
		p,
		_
	]);
	a(() => {
		j(w.current);
	}, [j]);
	let M = i((e) => {
		j(e.target);
	}, [j]), N = k.length > 0 && !!b;
	return /* @__PURE__ */ c(s, {
		ref: w,
		onScroll: M,
		sx: {
			height: "100%",
			overflow: "auto",
			position: "relative",
			borderRadius: "12px",
			width: "100%",
			overflowX: "hidden",
			"::-webkit-scrollbar": { width: "3px" },
			"::-webkit-scrollbar-thumb": { borderRadius: "4px" },
			"&:hover": { "::-webkit-scrollbar-thumb": { backgroundColor: "neutral.grey4" } }
		},
		children: /* @__PURE__ */ c(e, {
			table: E,
			rows: k,
			spacerSize: A,
			sx: {
				...f,
				height: k.length ? "auto" : "100%",
				cursor: N ? "pointer" : "default"
			},
			isLoading: p,
			enableSorting: m,
			expandedRowIndex: g,
			onRowClick: b,
			renderEmptyBlock: x,
			renderExpandableBlock: S
		})
	});
};
export { u as DEFAULT_ESTIMATE_SIZE, d as TableVirtualizedInfinite };
