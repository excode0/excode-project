"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, Columns3, Download, Search, SlidersHorizontal, X } from "lucide-react";
import { toast } from "sonner";
import { Checkbox } from "@/components/ui/switch";
import { Dropdown, DropdownLabel } from "@/components/ui/dropdown";
import { EmptyState } from "@/components/ui/empty-state";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type DataColumn<T> = {
  key: string;
  header: string;
  sortValue?: (row: T) => string | number;
  render?: (row: T) => React.ReactNode;
  className?: string;
  hideOnMobile?: boolean;
};

export function DataTable<T extends { id: string }>({
  rows,
  columns,
  searchKeys,
  filters,
  getRowId = (row) => row.id,
  emptyTitle = "Belum ada data",
  emptyDescription = "Data akan muncul di sini setelah tersedia.",
  pageSize = 8,
  toolbarEnd,
  onRowClick,
  bulkActions,
}: {
  rows: T[];
  columns: DataColumn<T>[];
  searchKeys: (keyof T)[];
  filters?: { key: keyof T; label: string; options: { value: string; label: string }[] }[];
  getRowId?: (row: T) => string;
  emptyTitle?: string;
  emptyDescription?: string;
  pageSize?: number;
  toolbarEnd?: React.ReactNode;
  onRowClick?: (row: T) => void;
  bulkActions?: { label: string; onClick: (ids: string[]) => void }[];
}) {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [hidden, setHidden] = useState<string[]>([]);
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});

  const visibleColumns = columns.filter((column) => !hidden.includes(column.key));

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    let result = rows;
    if (q) {
      result = result.filter((row) =>
        searchKeys.some((key) => String(row[key] ?? "").toLowerCase().includes(q)),
      );
    }
    for (const filter of filters ?? []) {
      const value = activeFilters[String(filter.key)];
      if (value && value !== "all") {
        result = result.filter((row) => String(row[filter.key]) === value);
      }
    }
    if (sortKey) {
      const column = columns.find((item) => item.key === sortKey);
      if (column?.sortValue) {
        result = [...result].sort((a, b) => {
          const av = column.sortValue!(a);
          const bv = column.sortValue!(b);
          if (av === bv) return 0;
          return (av > bv ? 1 : -1) * (sortDir === "asc" ? 1 : -1);
        });
      }
    }
    return result;
  }, [rows, query, filters, activeFilters, sortKey, sortDir, columns, searchKeys]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, pageCount - 1);
  const pageRows = filtered.slice(current * pageSize, current * pageSize + pageSize);
  const allSelected = pageRows.length > 0 && pageRows.every((row) => selected.includes(getRowId(row)));
  const activeFilterCount = Object.values(activeFilters).filter((value) => value && value !== "all").length;

  function toggleSort(column: DataColumn<T>) {
    if (!column.sortValue) return;
    if (sortKey === column.key) {
      setSortDir((dir) => (dir === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(column.key);
      setSortDir("asc");
    }
  }

  function toggleRow(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  return (
    <div className="rounded-2xl border border-line bg-surface-2/50">
      <div className="flex flex-col gap-3 border-b border-line p-3 md:flex-row md:items-center">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-fg-subtle" />
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(0);
            }}
            placeholder="Cari..."
            aria-label="Cari dalam tabel"
            className="h-9 w-full rounded-lg border border-line bg-surface pl-9 pr-3 text-xs text-fg placeholder:text-fg-subtle focus:border-gold-500/60 focus:outline-none md:max-w-xs"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {filters?.map((filter) => (
            <select
              key={String(filter.key)}
              value={activeFilters[String(filter.key)] ?? "all"}
              onChange={(event) => {
                setActiveFilters((prev) => ({ ...prev, [String(filter.key)]: event.target.value }));
                setPage(0);
              }}
              aria-label={filter.label}
              className="h-9 rounded-lg border border-line bg-surface px-2.5 text-[0.68rem] text-fg-muted focus:border-gold-500/60 focus:outline-none"
            >
              <option value="all">Semua {filter.label.toLowerCase()}</option>
              {filter.options.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          ))}
          {activeFilterCount ? (
            <button
              type="button"
              onClick={() => setActiveFilters({})}
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-line px-2 text-[0.65rem] text-fg-muted hover:text-fg"
            >
              <X className="size-3" /> Reset
            </button>
          ) : null}

          <Dropdown
            trigger={
              <button type="button" className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line px-2.5 text-[0.68rem] text-fg-muted hover:text-fg">
                <Columns3 className="size-3.5" /> Kolom
              </button>
            }
          >
            <DropdownLabel>Visibilitas kolom</DropdownLabel>
            {columns.map((column) => (
              <button
                key={column.key}
                type="button"
                onClick={() =>
                  setHidden((prev) => (prev.includes(column.key) ? prev.filter((key) => key !== column.key) : [...prev, column.key]))
                }
                className="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-xs text-fg-muted hover:bg-elevated hover:text-fg"
              >
                {column.header}
                <span className={cn("size-3 rounded-sm border", hidden.includes(column.key) ? "border-line" : "border-gold-500 bg-gold-500")} />
              </button>
            ))}
          </Dropdown>

          <button
            type="button"
            onClick={() => toast.success("Export disiapkan", { description: `${filtered.length} baris siap diunduh (demo).` })}
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-9")}
          >
            <Download className="size-3.5" /> Export
          </button>
          {toolbarEnd}
        </div>
      </div>

      {selected.length ? (
        <div className="flex flex-wrap items-center gap-2 border-b border-line bg-gold-500/[0.04] px-3 py-2">
          <span className="font-mono text-[0.62rem] text-gold-300">{selected.length} dipilih</span>
          {bulkActions?.map((action) => (
            <button
              key={action.label}
              type="button"
              onClick={() => {
                action.onClick(selected);
                setSelected([]);
              }}
              className="rounded-md border border-line bg-surface px-2 py-1 text-[0.62rem] text-fg-muted hover:text-fg"
            >
              {action.label}
            </button>
          ))}
          <button type="button" onClick={() => setSelected([])} className="ml-auto text-[0.62rem] text-fg-subtle hover:text-fg">
            Bersihkan pilihan
          </button>
        </div>
      ) : null}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-line bg-surface/60">
              <th className="w-10 px-3 py-2.5">
                <Checkbox
                  checked={allSelected}
                  onChange={(checked) =>
                    setSelected((prev) =>
                      checked
                        ? [...new Set([...prev, ...pageRows.map(getRowId)])]
                        : prev.filter((id) => !pageRows.some((row) => getRowId(row) === id)),
                    )
                  }
                />
              </th>
              {visibleColumns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={cn(
                    "px-3 py-2.5 font-mono text-[0.55rem] font-medium uppercase tracking-[0.12em] text-fg-subtle",
                    column.hideOnMobile && "hidden md:table-cell",
                    column.className,
                  )}
                >
                  {column.sortValue ? (
                    <button type="button" onClick={() => toggleSort(column)} className="inline-flex items-center gap-1 hover:text-fg">
                      {column.header}
                      {sortKey === column.key ? (
                        sortDir === "asc" ? <ArrowUp className="size-2.5" /> : <ArrowDown className="size-2.5" />
                      ) : (
                        <ArrowUpDown className="size-2.5 opacity-50" />
                      )}
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageRows.map((row) => (
              <tr
                key={getRowId(row)}
                onClick={() => onRowClick?.(row)}
                className={cn("border-b border-line/50 last:border-0 hover:bg-elevated/50", onRowClick && "cursor-pointer")}
              >
                <td className="px-3 py-3" onClick={(event) => event.stopPropagation()}>
                  <Checkbox checked={selected.includes(getRowId(row))} onChange={() => toggleRow(getRowId(row))} />
                </td>
                {visibleColumns.map((column) => (
                  <td
                    key={column.key}
                    className={cn(
                      "px-3 py-3 text-xs text-fg-muted",
                      column.hideOnMobile && "hidden md:table-cell",
                      column.className,
                    )}
                  >
                    {column.render ? column.render(row) : String((row as Record<string, unknown>)[column.key] ?? "—")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 ? (
        <div className="p-4">
          <EmptyState icon={SlidersHorizontal} title={emptyTitle} description={emptyDescription} />
        </div>
      ) : (
        <div className="flex flex-col items-center justify-between gap-3 border-t border-line px-3 py-2.5 sm:flex-row">
          <p className="font-mono text-[0.6rem] text-fg-subtle">
            {current * pageSize + 1}–{Math.min((current + 1) * pageSize, filtered.length)} dari {filtered.length}
          </p>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setPage(Math.max(0, current - 1))}
              disabled={current === 0}
              className="rounded-md border border-line px-2 py-1 text-[0.62rem] text-fg-muted disabled:opacity-40"
            >
              Sebelumnya
            </button>
            {Array.from({ length: pageCount }).map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setPage(index)}
                aria-current={current === index ? "page" : undefined}
                className={cn(
                  "size-6 rounded-md text-[0.6rem]",
                  current === index ? "bg-gold-500 font-semibold text-ink-950" : "text-fg-muted hover:bg-elevated",
                )}
              >
                {index + 1}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPage(Math.min(pageCount - 1, current + 1))}
              disabled={current >= pageCount - 1}
              className="rounded-md border border-line px-2 py-1 text-[0.62rem] text-fg-muted disabled:opacity-40"
            >
              Berikutnya
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
