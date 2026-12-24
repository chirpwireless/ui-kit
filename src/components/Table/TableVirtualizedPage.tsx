import { Box } from '@mui/material';
import { useVirtualizer, useWindowVirtualizer } from '@tanstack/react-virtual';
import { useEffect, useRef } from 'react';

import { Table } from './components/Table';
import { usePageScroller } from './hooks/usePageScroller';
import { useReactTable } from './hooks/useReactTable';
import { useVirtualTableRows } from './hooks/useVirtualTableRows';
import { DEFAULT_ESTIMATE_SIZE, type TableVirtualizedInfiniteProps } from './TableVirtualizedInfinite';

const OVERSCAN = 5;

export type TableVirtualizedPageProps<TData> = TableVirtualizedInfiniteProps<TData> & {
    /** The row a person comes back to: the page scrolls to it once, when it first appears. */
    initialRowId?: string;
};

/** Draws only the rows in view of a table that scrolls together with the page around it. */
export const TableVirtualizedPage = <TData,>({
    data,
    columns,
    sx = {},
    isLoading,
    enableSorting,
    defaultSorting,
    expandedRowIndex,
    hasNextPage,
    estimateSize = DEFAULT_ESTIMATE_SIZE,
    initialRowId,
    onBottomReached,
    onRowClick,
    renderEmptyBlock,
    renderExpandableBlock,
    rowSx,
}: TableVirtualizedPageProps<TData>) => {
    const tableRef = useRef<HTMLDivElement>(null);

    const { table, rows: allRows } = useReactTable({ data, columns, enableSorting, defaultSorting });
    const { scroller, offsetTop } = usePageScroller(tableRef, allRows.length > 0);

    const options = {
        count: allRows.length,
        estimateSize: () => estimateSize,
        getItemKey: (index: number) => allRows[index].id,
        overscan: OVERSCAN,
        scrollMargin: offsetTop,
    };

    const windowVirtualizer = useWindowVirtualizer<HTMLTableRowElement>({ ...options, enabled: scroller === null });
    const elementVirtualizer = useVirtualizer<HTMLElement, HTMLTableRowElement>({
        ...options,
        enabled: Boolean(scroller),
        getScrollElement: () => scroller ?? null,
    });

    const virtualizer = scroller ? elementVirtualizer : windowVirtualizer;
    const virtualRows = virtualizer.getVirtualItems();

    const { rows, spacerSize } = useVirtualTableRows({
        allRows,
        virtualRows,
        totalSize: virtualizer.getTotalSize(),
        estimateSize,
        scrollMargin: offsetTop,
        measureRef: virtualizer.measureElement,
        rowSx,
    });

    const isLastRowDrawn = virtualRows.length > 0 && virtualRows[virtualRows.length - 1].index === allRows.length - 1;
    // The count is part of the key: a longer list whose end is still in view has to grow again.
    const bottomKey = isLastRowDrawn && hasNextPage && !isLoading ? allRows.length : 0;
    const onBottomReachedRef = useRef(onBottomReached);

    const isPlaced = scroller !== undefined;
    const initialIndex = isPlaced && initialRowId ? allRows.findIndex(({ id }) => id === initialRowId) : -1;
    const isReturnedRef = useRef(false);

    const isRowClickable = allRows.length > 0 && Boolean(onRowClick);

    useEffect(() => {
        onBottomReachedRef.current = onBottomReached;
    });

    useEffect(() => {
        if (bottomKey > 0) onBottomReachedRef.current?.();
    }, [bottomKey]);

    useEffect(() => {
        if (initialIndex < 0 || isReturnedRef.current) return;

        isReturnedRef.current = true;
        virtualizer.scrollToIndex(initialIndex, { align: 'center' });
    }, [initialIndex, virtualizer]);

    return (
        <Box
            ref={tableRef}
            // Room for every row, or the first render is too short to show what scrolls the page.
            sx={{ width: '100%', minHeight: isPlaced ? undefined : `${allRows.length * estimateSize}px` }}
        >
            <Table
                table={table}
                rows={rows}
                spacerSize={spacerSize}
                sx={{ ...sx, height: 'auto', cursor: isRowClickable ? 'pointer' : 'default' }}
                isLoading={isLoading}
                enableSorting={enableSorting}
                expandedRowIndex={expandedRowIndex}
                onRowClick={onRowClick}
                renderEmptyBlock={renderEmptyBlock}
                renderExpandableBlock={renderExpandableBlock}
            />
        </Box>
    );
};
