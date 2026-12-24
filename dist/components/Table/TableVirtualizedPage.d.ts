import { TableVirtualizedInfiniteProps } from './TableVirtualizedInfinite';
export type TableVirtualizedPageProps<TData> = TableVirtualizedInfiniteProps<TData> & {
    /** The row a person comes back to: the page scrolls to it if the first rows shown have it, and never later. */
    initialRowId?: string;
};
/** Draws only the rows in view of a table that scrolls together with the page around it. */
export declare const TableVirtualizedPage: <TData>({ data, columns, sx, isLoading, enableSorting, defaultSorting, expandedRowIndex, hasNextPage, estimateSize, initialRowId, onBottomReached, onRowClick, renderEmptyBlock, renderExpandableBlock, rowSx, }: TableVirtualizedPageProps<TData>) => import('react').JSX.Element;
