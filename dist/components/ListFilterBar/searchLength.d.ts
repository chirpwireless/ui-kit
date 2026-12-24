/** Counts characters, not UTF-16 units, so the page and the server agree on where the limit is. */
export declare const isSearchTooLong: (search: string, maxLength: number) => boolean;
