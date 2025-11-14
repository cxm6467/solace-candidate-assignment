/**
 * Application-wide constants
 */

/** Maximum number of specialty chips to display before showing expand button */
export const MAX_SPECIALTY_DISPLAY = 3;

/** Cache revalidation time in seconds (1 hour) */
export const CACHE_REVALIDATION_TIME = 3600;

/** Default page size for pagination */
export const DEFAULT_PAGE_SIZE = 10;

/** Available page size options for pagination */
export const PAGE_SIZE_OPTIONS = [5, 10, 25, 50, 100] as const;

/** Maximum table container width in pixels */
export const TABLE_MAX_WIDTH = 400;

/** Chip height in pixels */
export const CHIP_HEIGHT = 24;

/** Chip font size in rem */
export const CHIP_FONT_SIZE = 0.75;

/** Query stale time in milliseconds (1 hour) */
export const QUERY_STALE_TIME_MS = 1000 * 60 * 60;

/** Query garbage collection time in milliseconds (2 hours) */
export const QUERY_GC_TIME_MS = 1000 * 60 * 60 * 2;