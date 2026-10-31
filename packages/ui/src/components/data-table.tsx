"use client";

import * as React from "react";
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Search,
  Filter,
} from "lucide-react";
import { cn } from "@ayursetu/utils";
import { Input } from "./input";
import { Button } from "./button";
import { Checkbox } from "./checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";

export interface ColumnDef<T> {
  header: string | React.ReactNode;
  accessorKey?: keyof T | string;
  cell?: (row: T, index: number) => React.ReactNode;
  sortable?: boolean;
  align?: "left" | "center" | "right";
  width?: string;
}

export interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];
  searchKey?: keyof T | string;
  searchPlaceholder?: string;
  statusKey?: keyof T | string;
  statusOptions?: { label: string; value: string }[];
  pageSize?: number;
  pageSizeOptions?: number[];
  selectable?: boolean;
  onSelectionChange?: (selectedRows: T[]) => void;
  batchActions?: (selectedRows: T[]) => React.ReactNode;
  isLoading?: boolean;
  emptyMessage?: string;
  className?: string;
}

type SortDirection = "asc" | "desc" | null;

export function DataTable<T extends Record<string, unknown>>({
  data,
  columns,
  searchKey,
  searchPlaceholder = "Search records...",
  statusKey,
  statusOptions,
  pageSize: initialPageSize = 10,
  pageSizeOptions = [10, 25, 50, 100],
  selectable = false,
  onSelectionChange,
  batchActions,
  isLoading = false,
  emptyMessage = "No records found matching your filters.",
  className,
}: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<string>("ALL");
  const [sortColumn, setSortColumn] = React.useState<string | null>(null);
  const [sortDirection, setSortDirection] = React.useState<SortDirection>(null);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(initialPageSize);
  const [selectedIndices, setSelectedIndices] = React.useState<Set<number>>(
    new Set(),
  );

  // 1. Filtering (Search & Status)
  const filteredData = React.useMemo(() => {
    return data.filter((row) => {
      // Search filter
      if (searchTerm.trim() && searchKey) {
        const val = row[searchKey as string];
        const strVal = val != null ? String(val).toLowerCase() : "";
        if (!strVal.includes(searchTerm.toLowerCase().trim())) {
          return false;
        }
      }

      // Status filter
      if (statusFilter !== "ALL" && statusKey) {
        const rowStatus = String(row[statusKey as string] ?? "");
        if (rowStatus.toUpperCase() !== statusFilter.toUpperCase()) {
          return false;
        }
      }

      return true;
    });
  }, [data, searchTerm, searchKey, statusFilter, statusKey]);

  // 2. Sorting
  const sortedData = React.useMemo(() => {
    if (!sortColumn || !sortDirection) return filteredData;

    return [...filteredData].sort((a, b) => {
      const aVal = a[sortColumn];
      const bVal = b[sortColumn];

      if (aVal == null && bVal == null) return 0;
      if (aVal == null) return 1;
      if (bVal == null) return -1;

      let comparison = 0;
      if (typeof aVal === "number" && typeof bVal === "number") {
        comparison = aVal - bVal;
      } else if (aVal instanceof Date && bVal instanceof Date) {
        comparison = aVal.getTime() - bVal.getTime();
      } else {
        comparison = String(aVal).localeCompare(String(bVal), undefined, {
          numeric: true,
        });
      }

      return sortDirection === "asc" ? comparison : -comparison;
    });
  }, [filteredData, sortColumn, sortDirection]);

  // 3. Pagination
  const totalItems = sortedData.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedData = React.useMemo(() => {
    const start = (safeCurrentPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, safeCurrentPage, pageSize]);

  // Handle Sort Toggle
  const handleSort = (colKey: string | undefined) => {
    if (!colKey) return;
    if (sortColumn !== colKey) {
      setSortColumn(colKey);
      setSortDirection("asc");
    } else if (sortDirection === "asc") {
      setSortDirection("desc");
    } else {
      setSortColumn(null);
      setSortDirection(null);
    }
  };

  // Handle Selection
  const isAllPageSelected =
    paginatedData.length > 0 &&
    paginatedData.every((_, idx) =>
      selectedIndices.has((safeCurrentPage - 1) * pageSize + idx),
    );

  const handleSelectAll = (checked: boolean) => {
    const newSelected = new Set(selectedIndices);
    paginatedData.forEach((_, idx) => {
      const globalIdx = (safeCurrentPage - 1) * pageSize + idx;
      if (checked) {
        newSelected.add(globalIdx);
      } else {
        newSelected.delete(globalIdx);
      }
    });
    setSelectedIndices(newSelected);

    if (onSelectionChange) {
      const selectedRows = Array.from(newSelected).map((i) => sortedData[i]);
      onSelectionChange(selectedRows);
    }
  };

  const handleSelectRow = (globalIdx: number, checked: boolean) => {
    const newSelected = new Set(selectedIndices);
    if (checked) {
      newSelected.add(globalIdx);
    } else {
      newSelected.delete(globalIdx);
    }
    setSelectedIndices(newSelected);

    if (onSelectionChange) {
      const selectedRows = Array.from(newSelected).map((i) => sortedData[i]);
      onSelectionChange(selectedRows);
    }
  };

  const selectedRowsArray = React.useMemo(() => {
    return Array.from(selectedIndices).map((i) => sortedData[i]).filter(Boolean);
  }, [selectedIndices, sortedData]);

  return (
    <div className={cn("space-y-4", className)}>
      {/* Header Toolbar (Filters & Search) */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex flex-1 items-center gap-3">
          {searchKey && (
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5a6a60]" />
              <Input
                placeholder={searchPlaceholder}
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="pl-9 h-10 text-xs"
              />
            </div>
          )}

          {statusKey && statusOptions && statusOptions.length > 0 && (
            <div className="w-48 shrink-0">
              <Select
                value={statusFilter}
                onValueChange={(val) => {
                  setStatusFilter(val);
                  setCurrentPage(1);
                }}
              >
                <SelectTrigger className="h-10 text-xs">
                  <div className="flex items-center gap-1.5 truncate">
                    <Filter className="h-3.5 w-3.5 text-[#5a6a60]" />
                    <SelectValue placeholder="All Statuses" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All Statuses</SelectItem>
                  {statusOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </div>

        {/* Batch Actions Toolbar */}
        {selectable && selectedIndices.size > 0 && batchActions && (
          <div className="flex items-center gap-2 animate-in fade-in-50">
            <span className="text-xs text-[#5a6a60] font-medium">
              {selectedIndices.size} selected
            </span>
            {batchActions(selectedRowsArray)}
          </div>
        )}
      </div>

      {/* Table Container */}
      <div className="rounded-[10px] border border-[#e2e9df] bg-white overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            {/* Table Header */}
            <thead>
              <tr className="border-b border-[#e2e9df] bg-[#eff5e9]/70 text-[#0d3d29] font-semibold text-xs tracking-wide uppercase">
                {selectable && (
                  <th className="w-10 px-4 py-3.5 text-center">
                    <Checkbox
                      checked={isAllPageSelected}
                      onCheckedChange={(checked) =>
                        handleSelectAll(Boolean(checked))
                      }
                      aria-label="Select all current page rows"
                    />
                  </th>
                )}
                {columns.map((col, idx) => {
                  const colKey = String(col.accessorKey || idx);
                  const isSorted = sortColumn === colKey;

                  return (
                    <th
                      key={colKey}
                      scope="col"
                      style={{ width: col.width }}
                      aria-sort={
                        col.sortable
                          ? isSorted
                            ? sortDirection === "asc"
                              ? "ascending"
                              : "descending"
                            : "none"
                          : undefined
                      }
                      tabIndex={col.sortable ? 0 : undefined}
                      className={cn(
                        "px-4 py-3.5 font-semibold text-xs text-[#0d3d29] select-none",
                        col.align === "center" && "text-center",
                        col.align === "right" && "text-right",
                        col.sortable &&
                          "cursor-pointer hover:bg-[#e2edd8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#297148] transition-colors",
                      )}
                      onClick={() => col.sortable && handleSort(colKey)}
                      onKeyDown={(e) => {
                        if (col.sortable && (e.key === "Enter" || e.key === " ")) {
                          e.preventDefault();
                          handleSort(colKey);
                        }
                      }}
                    >
                      <div
                        className={cn(
                          "inline-flex items-center gap-1.5",
                          col.align === "right" && "flex-row-reverse",
                        )}
                      >
                        <span>{col.header}</span>
                        {col.sortable && (
                          <span className="text-[#5a6a60]">
                            {isSorted && sortDirection === "asc" ? (
                              <ArrowUp className="h-3.5 w-3.5 text-[#297148]" />
                            ) : isSorted && sortDirection === "desc" ? (
                              <ArrowDown className="h-3.5 w-3.5 text-[#297148]" />
                            ) : (
                              <ArrowUpDown className="h-3.5 w-3.5 opacity-40 hover:opacity-100" />
                            )}
                          </span>
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-[#e2e9df] text-[#0f2a1e]">
              {isLoading ? (
                // Loading Skeleton Rows
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    {selectable && (
                      <td className="px-4 py-3.5 text-center">
                        <div className="h-4 w-4 bg-[#e2e9df] rounded-[4px] mx-auto" />
                      </td>
                    )}
                    {columns.map((_, colIdx) => (
                      <td key={colIdx} className="px-4 py-3.5">
                        <div className="h-4 bg-[#eff5e9] rounded-[4px] w-3/4" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : paginatedData.length === 0 ? (
                // Empty State
                <tr>
                  <td
                    colSpan={columns.length + (selectable ? 1 : 0)}
                    className="px-6 py-12 text-center text-[#5a6a60] text-xs"
                  >
                    <p className="font-medium text-sm text-[#0d3d29] mb-1">
                      No Records
                    </p>
                    <p>{emptyMessage}</p>
                  </td>
                </tr>
              ) : (
                // Data Rows
                paginatedData.map((row, rowIdx) => {
                  const globalIdx = (safeCurrentPage - 1) * pageSize + rowIdx;
                  const isSelected = selectedIndices.has(globalIdx);

                  return (
                    <tr
                      key={globalIdx}
                      className={cn(
                        "transition-colors hover:bg-[#faf6ef]/70",
                        isSelected && "bg-[#eff5e9]/50",
                      )}
                    >
                      {selectable && (
                        <td className="w-10 px-4 py-3 text-center">
                          <Checkbox
                            checked={isSelected}
                            onCheckedChange={(checked) =>
                              handleSelectRow(globalIdx, Boolean(checked))
                            }
                            aria-label={`Select row ${globalIdx + 1}`}
                          />
                        </td>
                      )}
                      {columns.map((col, colIdx) => {
                        const colKey = String(col.accessorKey || colIdx);
                        const value = col.accessorKey
                          ? row[col.accessorKey as string]
                          : undefined;

                        return (
                          <td
                            key={colKey}
                            className={cn(
                              "px-4 py-3 text-xs",
                              col.align === "center" && "text-center",
                              col.align === "right" && "text-right",
                            )}
                          >
                            {col.cell
                              ? col.cell(row, globalIdx)
                              : value != null
                                ? String(value)
                                : "—"}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 border-t border-[#e2e9df] bg-[#faf6ef]/50 text-xs text-[#5a6a60]">
          {/* Row Count / Page Size */}
          <div className="flex items-center gap-3">
            <span>
              Showing{" "}
              <strong>
                {totalItems === 0
                  ? 0
                  : (safeCurrentPage - 1) * pageSize + 1}
              </strong>{" "}
              to{" "}
              <strong>
                {Math.min(safeCurrentPage * pageSize, totalItems)}
              </strong>{" "}
              of <strong>{totalItems}</strong> entries
            </span>

            <div className="flex items-center gap-1.5 ml-2">
              <span>Show</span>
              <select
                aria-label="Rows per page"
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="h-8 rounded-[6px] border border-[#e2e9df] bg-white px-2 text-xs text-[#0f2a1e] focus:outline-none focus:ring-1 focus:ring-[#297148]"
              >
                {pageSizeOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <span>rows</span>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              disabled={safeCurrentPage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="h-8 px-2 gap-1 text-xs"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Previous</span>
            </Button>

            <span className="px-2 text-xs font-medium text-[#0d3d29]">
              Page {safeCurrentPage} of {totalPages}
            </span>

            <Button
              variant="outline"
              size="sm"
              disabled={safeCurrentPage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="h-8 px-2 gap-1 text-xs"
            >
              <span>Next</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

