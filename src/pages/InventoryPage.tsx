import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/src/store';
import { adjustInventory } from '@/src/store/wmsSlice';
import {
  PageHeader,
  Button,
  KPIWidget,
  StatusBadge,
  FormField,
  inputCls,
} from '@/src/components/ui/primitives';
import { DataTable } from '@/src/components/ui/DataTable';
import { DetailDrawer } from '@/src/components/ui/Overlay';
import {
  STOCK_LEDGER,
  PRODUCT_BATCHES,
  PRODUCT_SERIALS,
  REPLENISHMENT_RULES,
} from '@/src/data/mockData';
import type { InventoryBalance } from '@/src/types/wms';
import { formatNumber, formatDateTime, formatCompactCurrency } from '@/src/lib/utils';
import { toast } from 'sonner';

export default function InventoryPage() {
  const { pathname } = useLocation();
  const dispatch = useAppDispatch();
  const { inventoryBalances, clients, warehouses } = useAppSelector((s) => s.wms);
  const [selectedBal, setSelectedBal] = useState<InventoryBalance | null>(null);
  const [adjustDelta, setAdjustDelta] = useState('0');

  const clientName = (id: number) => clients.find((c) => c.clientId === id)?.clientName ?? '—';
  const whCode = (id: number) => warehouses.find((w) => w.warehouseId === id)?.warehouseCode ?? '—';

  // --- REPLENISHMENT ---
  if (pathname.startsWith('/replenishment')) {
    return (
      <div className="space-y-5">
        <PageHeader
          title={pathname === '/replenishment/tasks' ? 'Replenishment Tasks' : 'Min/Max Replenishment Rules'}
          subtitle="Automated reserve-to-forward-pick bin transfers preventing picking face stockouts."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {REPLENISHMENT_RULES.map((r) => (
            <div key={r.ruleId} className="surface-card p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-xs font-mono font-semibold text-slate-900 dark:text-slate-100">
                    {r.sku}
                  </div>
                  <div className="text-xs text-slate-500">{r.productName}</div>
                </div>
                <StatusBadge status={r.triggerStatus} />
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono">
                <div>
                  <div className="text-[10px] text-slate-400">Reserve</div>
                  <div className="font-semibold text-slate-800 dark:text-slate-200">{r.reserveBin}</div>
                  <div className="text-[10px] text-slate-500">{formatNumber(r.reserveQty)} EA</div>
                </div>
                <ArrowRight className="w-4 h-4 text-indigo-500 mx-auto" />
                <div className="text-right">
                  <div className="text-[10px] text-slate-400">Pick Face</div>
                  <div className="font-semibold text-indigo-600 dark:text-indigo-400">{r.pickBin}</div>
                  <div className="text-[10px] text-slate-500">{formatNumber(r.currentPickQty)} / {formatNumber(r.maxQty)}</div>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-mono">Min {r.minQty} · Max {r.maxQty}</span>
                <Button
                  size="sm"
                  variant={r.triggerStatus === 'Healthy' ? 'secondary' : 'primary'}
                  onClick={() => toast.success(`Replenishment task dispatched for ${r.sku}`, { description: `${r.reserveBin} → ${r.pickBin}` })}
                >
                  Trigger Transfer
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (pathname === '/inventory/ledger') {
    return (
      <div className="space-y-5">
        <PageHeader title="Stock Ledger" subtitle="Immutable transaction log backing every InventoryBalance change." />
        <DataTable
          data={STOCK_LEDGER}
          keyField="transactionId"
          exportName="nexora-stock-ledger"
          filterOptions={{ label: 'Type', key: 'transactionType', values: ['GRN Receipt', 'Putaway', 'Pick', 'Replenishment', 'QC Hold'] }}
          columns={[
            { key: 'transactionId', label: 'Txn ID', mono: true },
            { key: 'timestamp', label: 'Timestamp', mono: true, render: (r) => formatDateTime(r.timestamp) },
            { key: 'transactionType', label: 'Type' },
            { key: 'referenceNumber', label: 'Reference', mono: true },
            { key: 'sku', label: 'SKU', mono: true },
            { key: 'sourceBin', label: 'Source', mono: true },
            { key: 'destinationBin', label: 'Destination', mono: true },
            {
              key: 'qtyChange',
              label: 'Qty Delta',
              align: 'right',
              mono: true,
              render: (r) => (
                <span className={r.qtyChange >= 0 ? 'text-teal-600 dark:text-teal-400' : 'text-red-600 dark:text-red-400'}>
                  {r.qtyChange >= 0 ? `+${r.qtyChange}` : r.qtyChange}
                </span>
              ),
            },
            { key: 'balanceAfter', label: 'Balance', align: 'right', mono: true },
            { key: 'performedBy', label: 'By' },
          ]}
        />
      </div>
    );
  }

  if (pathname === '/inventory/batches') {
    return (
      <div className="space-y-5">
        <PageHeader title="Batch Tracking" subtitle="Lot traceability, manufacturing dates, and FEFO expiry monitoring." />
        <DataTable
          data={PRODUCT_BATCHES}
          keyField="batchId"
          exportName="nexora-batches"
          columns={[
            { key: 'batchNumber', label: 'Batch #', mono: true },
            { key: 'sku', label: 'SKU', mono: true },
            { key: 'productName', label: 'Product' },
            { key: 'clientId', label: 'Client', render: (r) => clientName(r.clientId) },
            { key: 'manufacturingDate', label: 'Mfg Date', mono: true },
            { key: 'expiryDate', label: 'Expiry Date', mono: true },
            { key: 'binCode', label: 'Bin', mono: true },
            { key: 'qty', label: 'Qty', align: 'right', mono: true },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          ]}
        />
      </div>
    );
  }

  if (pathname === '/inventory/serials') {
    return (
      <div className="space-y-5">
        <PageHeader title="Serial Number Registry" subtitle="Unit-level serial tracking for high-value electronics, calipers, and medical kits." />
        <DataTable
          data={PRODUCT_SERIALS}
          keyField="serialId"
          exportName="nexora-serials"
          columns={[
            { key: 'serialNumber', label: 'Serial #', mono: true },
            { key: 'sku', label: 'SKU', mono: true },
            { key: 'productName', label: 'Product' },
            { key: 'batchNumber', label: 'Batch', mono: true },
            { key: 'binCode', label: 'Bin', mono: true },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            { key: 'lastMovement', label: 'Last Move', mono: true, render: (r) => formatDateTime(r.lastMovement) },
          ]}
        />
      </div>
    );
  }

  const totalOnHand = inventoryBalances.reduce((s, b) => s + b.onHandQty, 0);
  const totalAvail = inventoryBalances.reduce((s, b) => s + b.availableQty, 0);
  const totalReserved = inventoryBalances.reduce((s, b) => s + b.reservedQty, 0);
  const totalVal = inventoryBalances.reduce((s, b) => s + b.onHandQty * b.unitValue, 0);

  return (
    <div className="space-y-5">
      <PageHeader
        title={
          pathname === '/inventory/transfers'
            ? 'Inventory Transfers'
            : pathname === '/inventory/adjustments'
              ? 'Stock Adjustments'
              : pathname === '/inventory/cycle-count'
                ? 'Cycle Counting'
                : 'Real-Time Inventory'
        }
        subtitle="Bin-level, client-isolated balances with optimistic concurrency row versions."
      />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KPIWidget label="On-Hand Units" value={formatNumber(totalOnHand)} />
        <KPIWidget label="Available to Promise" value={formatNumber(totalAvail)} deltaType="positive" />
        <KPIWidget label="Reserved / Allocated" value={formatNumber(totalReserved)} />
        <KPIWidget label="Total Stock Value" value={formatCompactCurrency(totalVal, 'INR')} />
      </div>

      <DataTable
        data={inventoryBalances}
        keyField="inventoryBalanceId"
        exportName="nexora-inventory"
        onRowClick={(b) => {
          setSelectedBal(b);
          setAdjustDelta('0');
        }}
        filterOptions={{
          label: 'Status',
          key: 'status',
          values: ['Available', 'Reserved', 'Allocated', 'Quarantine', 'Blocked'],
        }}
        columns={[
          { key: 'warehouseId', label: 'WH', mono: true, render: (r) => whCode(r.warehouseId) },
          { key: 'binCode', label: 'Bin', mono: true },
          { key: 'clientId', label: 'Client', render: (r) => clientName(r.clientId) },
          { key: 'sku', label: 'SKU', mono: true },
          { key: 'batchNumber', label: 'Batch', mono: true },
          { key: 'onHandQty', label: 'On Hand', align: 'right', mono: true, render: (r) => formatNumber(r.onHandQty) },
          { key: 'reservedQty', label: 'Reserved', align: 'right', mono: true, render: (r) => formatNumber(r.reservedQty) },
          { key: 'availableQty', label: 'Available', align: 'right', mono: true, render: (r) => formatNumber(r.availableQty) },
          { key: 'rowVersion', label: 'Version', mono: true },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
        ]}
      />

      <DetailDrawer
        open={Boolean(selectedBal)}
        onClose={() => setSelectedBal(null)}
        title={selectedBal ? `${selectedBal.sku} · ${selectedBal.binCode}` : ''}
        subtitle={selectedBal?.productName}
        footer={
          selectedBal && (
            <>
              <Button variant="secondary" onClick={() => setSelectedBal(null)}>Close</Button>
              <Button
                variant="primary"
                onClick={() => {
                  const delta = Number(adjustDelta);
                  if (!Number.isNaN(delta) && delta !== 0) {
                    dispatch(adjustInventory({ balanceId: selectedBal.inventoryBalanceId, delta }));
                    toast.success(`Adjusted ${selectedBal.binCode} by ${delta > 0 ? `+${delta}` : delta} EA`);
                  }
                  setSelectedBal(null);
                }}
              >
                Post Adjustment
              </Button>
            </>
          )
        }
      >
        {selectedBal && (
          <div className="space-y-4 text-xs">
            <dl className="divide-y divide-slate-100 dark:divide-slate-800">
              <div className="py-2 flex justify-between"><dt className="text-slate-500">Client Owner</dt><dd className="font-medium">{clientName(selectedBal.clientId)}</dd></div>
              <div className="py-2 flex justify-between"><dt className="text-slate-500">Status</dt><dd><StatusBadge status={selectedBal.status} /></dd></div>
              <div className="py-2 flex justify-between"><dt className="text-slate-500">On Hand</dt><dd className="font-mono">{formatNumber(selectedBal.onHandQty)}</dd></div>
              <div className="py-2 flex justify-between"><dt className="text-slate-500">Available</dt><dd className="font-mono">{formatNumber(selectedBal.availableQty)}</dd></div>
              <div className="py-2 flex justify-between"><dt className="text-slate-500">RowVersion</dt><dd className="font-mono">{selectedBal.rowVersion}</dd></div>
            </dl>
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
              <FormField label="Quick Adjustment Delta (+/- units)" hint="Posts immediately to InventoryBalance and StockLedger.">
                <input type="number" className={inputCls} value={adjustDelta} onChange={(e) => setAdjustDelta(e.target.value)} />
              </FormField>
            </div>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}
