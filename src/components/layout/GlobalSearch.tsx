import { useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Package, Building2, ShoppingCart, Compass } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/src/store';
import { setGlobalSearchOpen } from '@/src/store/appSlice';
import { NAVIGATION_CONFIG } from '@/src/config/navigation';

interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  route: string;
  group: 'Pages' | 'Clients' | 'Orders' | 'Products';
}

export function GlobalSearch() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const open = useAppSelector((s) => s.app.globalSearchOpen);
  const { clients, salesOrders, products } = useAppSelector((s) => s.wms);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    const pages: SearchResult[] = NAVIGATION_CONFIG.flatMap((g) => {
      if (g.path) return [{ id: g.id, title: g.label, subtitle: g.section, route: g.path, group: 'Pages' as const }];
      return (g.children ?? []).map((c) => ({
        id: c.id,
        title: `${g.label} · ${c.label}`,
        subtitle: c.path,
        route: c.path,
        group: 'Pages' as const,
      }));
    });
    const cliRes: SearchResult[] = clients.map((c) => ({
      id: `cli-${c.clientId}`,
      title: c.clientName,
      subtitle: `${c.clientCode} · ${c.industry}`,
      route: `/clients/${c.clientId}`,
      group: 'Clients',
    }));
    const soRes: SearchResult[] = salesOrders.map((o) => ({
      id: `so-${o.salesOrderId}`,
      title: o.orderNumber,
      subtitle: `${o.customerName} · ${o.status}`,
      route: `/outbound/orders/${o.salesOrderId}`,
      group: 'Orders',
    }));
    const prodRes: SearchResult[] = products.map((p) => ({
      id: `p-${p.productId}`,
      title: `${p.sku} — ${p.name}`,
      subtitle: p.category,
      route: `/products/${p.productId}`,
      group: 'Products',
    }));
    const all = [...pages, ...cliRes, ...soRes, ...prodRes];
    if (!q) return all.slice(0, 12);
    return all
      .filter((r) => r.title.toLowerCase().includes(q) || r.subtitle.toLowerCase().includes(q))
      .slice(0, 14);
  }, [query, clients, salesOrders, products]);

  if (!open) return null;

  const iconFor = (g: SearchResult['group']) => {
    if (g === 'Clients') return <Building2 className="w-3.5 h-3.5 text-teal-500" />;
    if (g === 'Orders') return <ShoppingCart className="w-3.5 h-3.5 text-indigo-500" />;
    if (g === 'Products') return <Package className="w-3.5 h-3.5 text-amber-500" />;
    return <Compass className="w-3.5 h-3.5 text-slate-400" />;
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 flex items-start justify-center pt-[12vh] px-4"
      onClick={() => dispatch(setGlobalSearchOpen(false))}
    >
      <div
        className="w-full max-w-xl surface-elevated overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') dispatch(setGlobalSearchOpen(false));
              if (e.key === 'Enter' && results[0]) {
                navigate(results[0].route);
                dispatch(setGlobalSearchOpen(false));
              }
            }}
            placeholder="Jump to module, sales order, SKU, or client..."
            className="flex-1 bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => dispatch(setGlobalSearchOpen(false))}
            className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 cursor-pointer"
          >
            ESC
          </button>
        </div>
        <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/70">
          {results.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-500">
              No matching records found for “{query}”.
            </div>
          ) : (
            results.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  navigate(r.route);
                  dispatch(setGlobalSearchOpen(false));
                }}
                className="w-full flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {iconFor(r.group)}
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-900 dark:text-slate-100 truncate">
                      {r.title}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {r.group} · {r.subtitle}
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
