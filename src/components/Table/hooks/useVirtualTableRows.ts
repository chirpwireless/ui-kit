import { SxProps } from '@mui/material';
import { Row } from '@tanstack/react-table';
import type { VirtualItem } from '@tanstack/react-virtual';
import { useMemo } from 'react';

type Props<TData> = {
    allRows: Row<TData>[];
    virtualRows: VirtualItem[];
    totalSize: number;
    estimateSize: number;
    /** How far from the start of the scrolled content the table begins. */
    scrollMargin?: number;
    measureRef(node: HTMLTableRowElement | null): void;
    rowSx?: (row: Row<TData>) => SxProps | undefined;
};

/** The rows to draw and the room to keep for the ones out of the DOM. */
export const useVirtualTableRows = <TData>({
    allRows,
    virtualRows,
    totalSize,
    estimateSize,
    scrollMargin = 0,
    measureRef,
    rowSx,
}: Props<TData>) => {
    // Rows out of the DOM still need their room, otherwise the last ones end up below the scroll range
    const renderedSize = virtualRows.length ? virtualRows[virtualRows.length - 1].end - virtualRows[0].start : 0;
    const spacerSize = Math.max(totalSize - renderedSize, 0);

    const rows = useMemo(() => {
        // Rendered rows keep their place in the table flow, so the whole window shares one offset
        const windowOffset = virtualRows.length ? virtualRows[0].start - scrollMargin : 0;

        return virtualRows.map((virtualRow) => {
            const row = allRows[virtualRow.index] as Row<TData>;
            const sxProps = {
                height: `${estimateSize}px`,
                transform: `translateY(${windowOffset}px)`,
            } as SxProps;

            const customRowSx = rowSx?.(row);

            return {
                ...row,
                sx: { ...sxProps, ...(customRowSx || {}) },
                virtualIndex: virtualRow.index,
                measureRef,
            };
        });
    }, [virtualRows, allRows, rowSx, estimateSize, measureRef, scrollMargin]);

    return { rows, spacerSize: rows.length ? spacerSize : undefined };
};
