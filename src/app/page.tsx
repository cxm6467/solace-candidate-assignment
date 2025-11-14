"use client";

import { useState, useMemo } from "react";
import { Advocate } from "./types/advocate";
import {
  Container,
  Typography,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Chip,
  Stack,
  IconButton,
  Tooltip,
  TableSortLabel,
  CircularProgress,
  Alert,
  TablePagination,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import RefreshIcon from "@mui/icons-material/Refresh";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { useThemeMode } from "./providers/ThemeProvider";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  createColumnHelper,
  flexRender,
  SortingState,
} from "@tanstack/react-table";
import {
  formatPhoneNumber,
  MAX_SPECIALTY_DISPLAY,
  DEFAULT_PAGE_SIZE,
  PAGE_SIZE_OPTIONS,
  TABLE_MAX_WIDTH,
  CHIP_HEIGHT,
  CHIP_FONT_SIZE,
  globalAdvocateFilter,
} from "@/utils";
import { useAdvocates } from "@/hooks/useAdvocates";
import { useCreateAdvocate } from "@/hooks/useCreateAdvocate";
import AddAdvocateModal, { AdvocateFormData } from "@/components/AddAdvocateModal";
import PersonAddIcon from "@mui/icons-material/PersonAdd";

const columnHelper = createColumnHelper<Advocate>();

export default function Home() {
  const { data: advocates = [], isLoading, error } = useAdvocates();
  const createAdvocate = useCreateAdvocate();
  const [searchTerm, setSearchTerm] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [modalOpen, setModalOpen] = useState(false);
  const { mode, toggleTheme } = useThemeMode();

  const toggleRowExpansion = (rowId: string) => {
    setExpandedRows((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(rowId)) {
        newSet.delete(rowId);
      } else {
        newSet.add(rowId);
      }
      return newSet;
    });
  };

  const columns = useMemo(() => [
    columnHelper.accessor("firstName", {
      header: "First Name",
      cell: (info) => (
        <Typography variant="body2" fontWeight={600}>
          {info.getValue()}
        </Typography>
      ),
    }),
    columnHelper.accessor("lastName", {
      header: "Last Name",
      cell: (info) => (
        <Typography variant="body2" fontWeight={600}>
          {info.getValue()}
        </Typography>
      ),
    }),
    columnHelper.accessor("city", {
      header: "City",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("degree", {
      header: "Degree",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("specialties", {
      header: "Specialties",
      enableSorting: false,
      cell: (info) => {
        const specialties = info.getValue();
        const rowId = info.row.id;
        const expanded = expandedRows.has(rowId);
        const hasMore = specialties.length > MAX_SPECIALTY_DISPLAY;
        const displayedSpecialties = expanded ? specialties : specialties.slice(0, MAX_SPECIALTY_DISPLAY);

        return (
          <Box sx={{ maxWidth: TABLE_MAX_WIDTH }}>
            <Stack
              direction="row"
              spacing={0.5}
              flexWrap="wrap"
              useFlexGap
              role="list"
              aria-label={`Specialties: ${specialties.join(", ")}`}
              sx={{ gap: 0.5 }}
            >
              {displayedSpecialties.map((specialty, index) => (
                <Chip
                  key={index}
                  label={specialty}
                  size="small"
                  variant="filled"
                  sx={{
                    fontSize: `${CHIP_FONT_SIZE}rem`,
                    height: `${CHIP_HEIGHT}px`,
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                    fontWeight: 500,
                    opacity: 0.9,
                    "&:hover": {
                      opacity: 1,
                    },
                  }}
                  role="listitem"
                />
              ))}
              {hasMore && (
                <Chip
                  label={expanded ? "Show less" : `+${specialties.length - MAX_SPECIALTY_DISPLAY} more`}
                  size="small"
                  variant="outlined"
                  onClick={() => toggleRowExpansion(rowId)}
                  sx={{
                    fontSize: `${CHIP_FONT_SIZE}rem`,
                    height: `${CHIP_HEIGHT}px`,
                    fontWeight: 500,
                    cursor: "pointer",
                    borderColor: "primary.main",
                    color: "primary.main",
                    "&:hover": {
                      bgcolor: "primary.main",
                      color: "primary.contrastText",
                      borderColor: "primary.main",
                    },
                  }}
                  role="button"
                  aria-label={expanded ? "Show fewer specialties" : `Show ${specialties.length - MAX_SPECIALTY_DISPLAY} more specialties`}
                />
              )}
            </Stack>
          </Box>
        );
      },
    }),
    columnHelper.accessor("yearsOfExperience", {
      header: "Years of Experience",
      cell: (info) => {
        const years = info.getValue();
        return (
          <Typography variant="body2" component="span">
            {years} {years === 1 ? "year" : "years"}
          </Typography>
        );
      },
    }),
    columnHelper.accessor("phoneNumber", {
      header: "Phone Number",
      enableSorting: false,
      cell: (info) => {
        const phoneNumber = info.getValue();
        return (
          <Typography variant="body2" sx={{ whiteSpace: "nowrap" }}>
            {formatPhoneNumber(phoneNumber)}
          </Typography>
        );
      },
    }),
  ], [expandedRows]);

  const table = useReactTable({
    data: advocates,
    columns,
    state: {
      sorting,
      globalFilter: searchTerm,
      pagination: {
        pageIndex: page,
        pageSize,
      },
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setSearchTerm,
    onPaginationChange: (updater) => {
      if (typeof updater === 'function') {
        const newState = updater({ pageIndex: page, pageSize });
        setPage(newState.pageIndex);
        setPageSize(newState.pageSize);
      }
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    globalFilterFn: globalAdvocateFilter,
  });

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const onClick = () => {
    setSearchTerm("");
    setPage(0); // Reset to first page when clearing search
  };

  const handlePageChange = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handlePageSizeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPageSize(parseInt(event.target.value, 10));
    setPage(0); // Reset to first page when changing page size
  };

  const handleAddAdvocate = (data: AdvocateFormData) => {
    createAdvocate.mutate(data);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
        <Typography
          variant="h3"
          component="h1"
          sx={{ fontWeight: 600 }}
          role="heading"
          aria-level={1}
        >
          Solace Advocates
        </Typography>
        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <Button
            variant="contained"
            startIcon={<PersonAddIcon />}
            onClick={() => setModalOpen(true)}
            aria-label="Add new advocate"
          >
            Add Advocate
          </Button>
          <Tooltip title={`Switch to ${mode === "light" ? "dark" : "light"} mode`}>
            <IconButton
              onClick={toggleTheme}
              color="inherit"
              aria-label={`Switch to ${mode === "light" ? "dark" : "light"} mode`}
              size="large"
            >
              {mode === "dark" ? <Brightness7Icon /> : <Brightness4Icon />}
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {/* Error State */}
      {error && (
        <Alert severity="error" sx={{ mb: 4 }}>
          Failed to load advocates. Please try again later.
        </Alert>
      )}

      {/* Loading State */}
      {isLoading && (
        <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
          <CircularProgress size={60} />
        </Box>
      )}

      <Paper
        elevation={2}
        sx={{ p: 3, mb: 4 }}
        role="search"
        aria-label="Advocate search form"
      >
        <Typography variant="h6" component="h2" gutterBottom>
          Search Advocates
        </Typography>
        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search by name, city, degree, specialty, or experience..."
            value={searchTerm}
            onChange={onChange}
            slotProps={{
              input: {
                startAdornment: <SearchIcon sx={{ mr: 1, color: "action.active" }} aria-hidden="true" />,
              },
              htmlInput: {
                "aria-label": "Search advocates",
                "aria-describedby": "search-description",
              },
            }}
          />
          <Button
            variant="outlined"
            startIcon={<RefreshIcon aria-hidden="true" />}
            onClick={onClick}
            sx={{ minWidth: "120px" }}
            aria-label="Reset search filters"
          >
            Reset
          </Button>
        </Box>
        <Typography
          id="search-description"
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1, mb: 0 }}
          role="status"
          aria-live="polite"
        >
          {searchTerm ? (
            <>
              Searching for: <strong>{searchTerm}</strong> ({table.getFilteredRowModel().rows.length} result{table.getFilteredRowModel().rows.length !== 1 ? 's' : ''} found)
            </>
          ) : (
            "Enter search terms to filter advocates by name, city, degree, specialty, or experience"
          )}
        </Typography>
      </Paper>

      {!isLoading && !error && (
        <>
          <TableContainer
        component={Paper}
        elevation={2}
        role="region"
        aria-label="Advocates table"
        sx={{
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        <Table
          sx={{
            minWidth: 650,
            "& .MuiTableCell-root": {
              borderBottom: "1px solid",
              borderColor: "divider",
            },
          }}
          aria-label="List of advocates with their details"
        >
          <TableHead>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow
                key={headerGroup.id}
                sx={{
                  bgcolor: "primary.main",
                  "& .MuiTableCell-root": {
                    borderBottom: "none",
                  },
                }}
              >
                {headerGroup.headers.map((header) => (
                  <TableCell
                    key={header.id}
                    sx={{
                      color: "white",
                      fontWeight: 600,
                      fontSize: "0.875rem",
                      letterSpacing: "0.5px",
                    }}
                    scope="col"
                  >
                    {header.isPlaceholder ? null : (
                      <Box
                        sx={{
                          cursor: header.column.getCanSort() ? "pointer" : "default",
                        }}
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {header.column.getCanSort() ? (
                          <TableSortLabel
                            active={!!header.column.getIsSorted()}
                            direction={
                              header.column.getIsSorted() === "asc"
                                ? "asc"
                                : header.column.getIsSorted() === "desc"
                                ? "desc"
                                : "asc"
                            }
                            sx={{
                              color: "white !important",
                              "&.Mui-active": { color: "white !important" },
                              "& .MuiTableSortLabel-icon": {
                                color: "white !important",
                              },
                            }}
                          >
                            {flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                          </TableSortLabel>
                        ) : (
                          flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )
                        )}
                      </Box>
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableHead>
          <TableBody>
            {table.getRowModel().rows.map((row, rowIndex) => (
              <TableRow
                key={row.id}
                sx={{
                  bgcolor: rowIndex % 2 === 0 ? "background.paper" : "action.hover",
                  "&:hover": {
                    bgcolor: "action.selected",
                    transition: "background-color 0.2s ease",
                  },
                  "& .MuiTableCell-root": {
                    py: 1.5,
                  },
                }}
                role="row"
              >
                {row.getVisibleCells().map((cell, index) => (
                  <TableCell
                    key={cell.id}
                    scope={index === 0 ? "row" : undefined}
                    sx={{
                      verticalAlign: "top",
                    }}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
          </TableContainer>

          {/* Pagination */}
          <Paper elevation={2} sx={{ mt: 2 }}>
            <TablePagination
              component="div"
              count={table.getFilteredRowModel().rows.length}
              page={page}
              onPageChange={handlePageChange}
              rowsPerPage={pageSize}
              onRowsPerPageChange={handlePageSizeChange}
              rowsPerPageOptions={PAGE_SIZE_OPTIONS as unknown as number[]}
              labelRowsPerPage="Items per page:"
              aria-label="Pagination controls"
            />
          </Paper>

          {/* Empty State */}
          {table.getFilteredRowModel().rows.length === 0 && (
            <Paper
              elevation={1}
              sx={{ p: 4, mt: 2, textAlign: "center" }}
              role="status"
              aria-live="polite"
            >
              <Typography variant="h6" color="text.secondary">
                {searchTerm ? `No advocates found matching "${searchTerm}"` : "No advocates available"}
              </Typography>
            </Paper>
          )}
        </>
      )}

      {/* Add Advocate Modal */}
      <AddAdvocateModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleAddAdvocate}
        isSubmitting={createAdvocate.isPending}
      />
    </Container>
  );
}
