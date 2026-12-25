import { Box, SxProps } from '@mui/material';
import { Row } from '@tanstack/react-table';
import { useVirtualizer } from '@tanstack/react-virtual';
import { useCallback, useEffect, useRef } from 'react';

import { useDebounceCallback } from '../../hooks/use-debounce-callback';

import { Table } from './components/Table';
import { useReactTable } from './hooks/useReactTable';
import { useVirtualTableRows } from './hooks/useVirtualTableRows';
import { Props as TableProps } from './Table';

export const DEFAULT_ESTIMATE_SIZE = 60;

export type TableVirtualizedInfiniteProps<TData> = Omit<TableProps<TData>, 'page'> & {
    hasNextPage: boolean;
    estimateSize?: number;
    onBottomReached?(): void;
    rowSx?: (row: Row<TData>) => SxProps | undefined;
};

export const TableVirtualizedInfinite = <TData,>({
    data,
    columns,
    sx = {},
    isLoading,
    enableSorting,
    defaultSorting,
    expandedRowIndex,
    hasNextPage,
    estimateSize = DEFAULT_ESTIMATE_SIZE,
    onBottomReached,
    onRowClick,
    renderEmptyBlock,
    renderExpandableBlock,
    rowSx,
}: TableVirtualizedInfiniteProps<TData>) => {
    const virtualizedRef = useRef<HTMLDivElement>(null);
    const debouncedOnBottomReached = useDebounceCallback(onBottomReached, 300);

    const { table, rows: allRows } = useReactTable({
        data,
        columns,
        enableSorting,
        defaultSorting,
    });

    const rowVirtualizer = useVirtualizer<HTMLDivElement, HTMLTableRowElement>({
        count: allRows.length,
        estimateSize: () => estimateSize,
        getScrollElement: () => virtualizedRef?.current ?? null,
        overscan: 5,
    });

    const { rows, spacerSize } = useVirtualTableRows({
        allRows,
        virtualRows: rowVirtualizer.getVirtualItems(),
        totalSize: rowVirtualizer.getTotalSize(),
        estimateSize,
        measureRef: rowVirtualizer.measureElement,
        rowSx,
    });

    const checkAndLoadMore = useCallback(
        (containerRefElement?: HTMLDivElement | null) => {
            if (!containerRefElement || isLoading || !hasNextPage) return;

            const { scrollHeight, scrollTop, clientHeight } = containerRefElement;
            const shouldLoadMore =
                scrollHeight - scrollTop - clientHeight < clientHeight * 0.3 || scrollHeight <= clientHeight;

            if (shouldLoadMore) {
                debouncedOnBottomReached?.();
            }
        },
        [debouncedOnBottomReached, isLoading, hasNextPage],
    );

    useEffect(() => {
        checkAndLoadMore(virtualizedRef.current);
    }, [checkAndLoadMore]);

    const handleScroll = useCallback(
        (e: React.UIEvent<HTMLDivElement>) => {
            checkAndLoadMore(e.target as HTMLDivElement);
        },
        [checkAndLoadMore],
    );

    // With no rows the empty block fills the wrapper, and there is nothing there to click
    const isRowClickable = rows.length > 0 && Boolean(onRowClick);

    return (
        <Box
            ref={virtualizedRef}
            onScroll={handleScroll}
            sx={{
                height: '100%',
                overflow: 'auto',
                position: 'relative',
                borderRadius: '12px',
                width: '100%',
                overflowX: 'hidden',

                '::-webkit-scrollbar': {
                    width: '3px',
                },

                '::-webkit-scrollbar-thumb': {
                    borderRadius: '4px',
                },

                '&:hover': {
                    '::-webkit-scrollbar-thumb': {
                        backgroundColor: 'neutral.grey4',
                    },
                },
            }}
        >
            <Table
                table={table}
                rows={rows}
                spacerSize={spacerSize}
                sx={{
                    ...sx,
                    height: rows.length ? 'auto' : '100%',
                    cursor: isRowClickable ? 'pointer' : 'default',
                }}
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
