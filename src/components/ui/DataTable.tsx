import { useState, useMemo, type ReactNode } from 'react';
import {
  Search,
  ArrowUpDown,
  Download,
  ChevronLeft,
  ChevronRight,
  Columns3,
} from 'lucide-react';
import { cn, exportToCSV } from '@/src/lib/utils';
import { Button, EmptyState } from './primitives';

export interface ColumnDef<T> {
  key: string;
  label: string;
  align?: 'left' | 'right' | 'center';
  sortable?: boolean;
  mono?: boolean;
  className?: string;
  render?: (row: T) => ReactNode;
  exportValue?: (row: T) => string | number;
}

interface DataTableProps<T extends object> {
  data: T[];
  columns: ColumnDef<T>[];
  keyField: keyof T;
  searchPlaceholder?: string;
  searchKeys?: (keyof T)[];
  filterOptions?: {
    label: string;
    key: keyof T;
    values: string[];
  };
  pageSize?: number;
  exportName?: string;
  onRowClick?: (row: T) => void;
  bulkActions?: (selectedRows: T[], clear: () => void) => ReactNode;
  toolbarExtra?: ReactNode;
  emptyTitle?: string;
  emptyDescription?: string;
}

export function DataTable<T extends object>({
  data,
  columns,
  keyField,
  searchPlaceholder = 'Search records...',
  searchKeys,
  filterOptions,
  pageSize = 10,
  exportName = 'nexora-export',
  onRowClick,
  bulkActions,
  toolbarExtra,
  emptyTitle = 'No matching records',
  emptyDescription = 'Try clearing your search or status filter.',
}: DataTableProps<T>) {
  const [search, setSearch] = useState('');
  const [filterVal, setFilterVal] = useState('All');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [hiddenCols, setHiddenCols] = useState<Set<string>>(new Set());
  const [colMenuOpen, setColMenuOpen] = useState(false);

  const visibleColumns = columns.filter((c) => !hiddenCols.has(c.key));

  const processed = useMemo(() => {
    let rows = [...data];
    if (filterOptions && filterVal !== 'All') {
      rows = rows.filter((r) => String(r[filterOptions.key] ?? '') === filterVal);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      rows = rows.filter((r) => {
        const keys = searchKeys ?? (Object.keys(r) as (keyof T)[]);
        return keys.some((k) => String(r[k] ?? '').toLowerCase().includes(q));
      });
    }
    if (sortKey) {
      rows.sort((a, b) => {
        const va = (a as Record<string, unknown>)[sortKey];
        const vb = (b as Record<string, unknown>)[sortKey];
        if (typeof va === 'number' && typeof vb === 'number') {
          return sortDir === 'asc' ? va - vb : vb - va;
        }
        return sortDir === 'asc'
          ? String(va ?? '').localeCompare(String(vb ?? ''))
          : String(vb ?? '').localeCompare(String(va ?? ''));
      });
    }
    return rows;
  }, [data, search, searchKeys, filterOptions, filterVal, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(processed.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginated = processed.slice((safePage - 1) * pageSize, safePage * pageSize);

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const toggleRow = (id: string) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelected(next);
  };

  const toggleAll = () => {
    if (selected.size === paginated.length && paginated.length > 0) {
      setSelected(new Set());
    } else {
      setSelected(new Set(paginated.map((r) => String(r[keyField]))));
    }
  };

  const selectedRows = data.filter((r) => selected.has(String(r[keyField])));

  const handleExport = () => {
    const exportRows = processed.map((row) => {
      const obj: Record<string, unknown> = {};
      visibleColumns.forEach((c) => {
        obj[c.label] = c.exportValue
          ? c.exportValue(row)
          : (row as Record<string, unknown>)[c.key] ?? '';
      });
      return obj;
    });
    exportToCSV(exportRows, exportName);
  };

  return (
    <div className="surface-card overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 px-3.5 py-2.5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[200px]">
          <div className="relative flex-1 max-w-xs min-w-[180px]">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={searchPlaceholder}
              className="w-full h-8 pl-8 pr-2.5 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {filterOptions && (
            <div className="flex items-center gap-0.5 bg-slate-100 dark:bg-slate-800/80 p-0.5 rounded-md overflow-x-auto max-w-full">
              {['All', ...filterOptions.values].slice(0, 6).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => {
                    setFilterVal(v);
                    setPage(1);
                  }}
                  className={cn(
                    'px-2.5 py-1 text-[11.5px] font-medium rounded-[4px] whitespace-nowrap transition-colors cursor-pointer',
                    filterVal === v
                      ? 'bg-white dark:bg-[#111827] text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  )}
                >
                  {v}
                </button>
              ))}
            </div>
          )}

          {bulkActions && selectedRows.length > 0 && (
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-700">
              <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400">
                {selectedRows.length} selected
              </span>
              {bulkActions(selectedRows, () => setSelected(new Set()))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {toolbarExtra}
          <div className="relative">
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setColMenuOpen((v) => !v)}
              title="Toggle columns"
            >
              <Columns3 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Columns</span>
            </Button>
            {colMenuOpen && (
              <div className="absolute right-0 mt-1 w-48 surface-elevated p-2 z-20 space-y-1">
                {columns.map((c) => (
                  <label
                    key={c.key}
                    className="flex items-center gap-2 px-2 py-1 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={!hiddenCols.has(c.key)}
                      onChange={() => {
                        const next = new Set(hiddenCols);
                        if (next.has(c.key)) next.delete(c.key);
                        else if (visibleColumns.length > 2) next.add(c.key);
                        setHiddenCols(next);
                      }}
                      className="rounded border-slate-300 text-indigo-600"
                    />
                    <span className="truncate">{c.label}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
          <Button size="sm" variant="secondary" onClick={handleExport}>
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export</span>
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50/90 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-10">
            <tr>
              {bulkActions && (
                <th className="w-9 px-3 py-2.5">
                  <input
                    type="checkbox"
                    checked={paginated.length > 0 && selected.size === paginated.length}
                    onChange={toggleAll}
                    className="rounded border-slate-300 dark:border-slate-600 text-indigo-600"
                    aria-label="Select all"
                  />
                </th>
              )}
              {visibleColumns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => col.sortable !== false && toggleSort(col.key)}
                  className={cn(
                    'px-3.5 py-2.5 text-[11.5px] font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap select-none',
                    col.align === 'right' && 'text-right',
                    col.align === 'center' && 'text-center',
                    col.sortable !== false && 'cursor-pointer hover:text-slate-800 dark:hover:text-slate-200'
                  )}
                >
                  <span
                    className={cn(
                      'inline-flex items-center gap-1',
                      col.align === 'right' && 'flex-row-reverse'
                    )}
                  >
                    <span>{col.label}</span>
                    {col.sortable !== false && (
                      <ArrowUpDown
                        className={cn(
                          'w-3 h-3',
                          sortKey === col.key ? 'text-indigo-500' : 'opacity-40'
                        )}
                      />
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-[12.5px]">
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={visibleColumns.length + (bulkActions ? 1 : 0)}>
                  <EmptyState title={emptyTitle} description={emptyDescription} />
                </td>
              </tr>
            ) : (
              paginated.map((row) => {
                const id = String(row[keyField]);
                const isSel = selected.has(id);
                return (
                  <tr
                    key={id}
                    onClick={() => onRowClick?.(row)}
                    className={cn(
                      'h-10 transition-colors',
                      onRowClick && 'cursor-pointer',
                      isSel
                        ? 'bg-indigo-50/60 dark:bg-indigo-950/30'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/45'
                    )}
                  >
                    {bulkActions && (
                      <td className="px-3 py-2" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isSel}
                          onChange={() => toggleRow(id)}
                          className="rounded border-slate-300 dark:border-slate-600 text-indigo-600"
                        />
                      </td>
                    )}
                    {visibleColumns.map((col) => (
                      <td
                        key={col.key}
                        className={cn(
                          'px-3.5 py-2 whitespace-nowrap text-slate-700 dark:text-slate-300',
                          col.align === 'right' && 'text-right tabular-nums',
                          col.align === 'center' && 'text-center',
                          col.mono && 'font-mono tabular-nums text-[12px]',
                          col.className
                        )}
                      >
                        {col.render
                          ? col.render(row)
                          : String((row as Record<string, unknown>)[col.key] ?? '—')}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 border-t border-slate-200 dark:border-slate-800 text-[11.5px] text-slate-500 dark:text-slate-400">
        <span className="font-mono tabular-nums">
          {processed.length === 0
            ? '0 records'
            : `${(safePage - 1) * pageSize + 1}–${Math.min(
                safePage * pageSize,
                processed.length
              )} of ${processed.length}`}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="p-1 rounded border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <span className="px-2 font-mono tabular-nums">
            {safePage} / {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="p-1 rounded border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Next page"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
