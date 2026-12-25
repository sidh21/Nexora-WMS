import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Plus, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/src/store';
import { createGoodsReceipt, updateQCStatus, completePutawayTask } from '@/src/store/wmsSlice';
import {
  PageHeader,
  Button,
  KPIWidget,
  StatusBadge,
  TaskPriorityIndicator,
  FormField,
  inputCls,
} from '@/src/components/ui/primitives';
import { DataTable } from '@/src/components/ui/DataTable';
import { DetailDrawer, ModalDialog } from '@/src/components/ui/Overlay';
import {
  PURCHASE_ORDERS,
  ASNS,
  DOCK_APPOINTMENTS,
  QUARANTINE_ITEMS,
} from '@/src/data/mockData';
import type { AdvanceShipmentNotice, QCInspection } from '@/src/types/wms';
import { formatCurrency, formatNumber, formatDateTime, cn } from '@/src/lib/utils';
import { toast } from 'sonner';

const INBOUND_STEPS = ['PO Issued', 'ASN Created', 'At Gate', 'Unloading', 'QC Pending', 'Completed'];

export default function InboundQCPage() {
  const { pathname } = useLocation();
  const dispatch = useAppDispatch();
  const { goodsReceipts, qcInspections, putawayTasks, clients } = useAppSelector((s) => s.wms);

  const [selectedAsn, setSelectedAsn] = useState<AdvanceShipmentNotice | null>(null);
  const [selectedQc, setSelectedQc] = useState<QCInspection | null>(null);
  const [grnModalOpen, setGrnModalOpen] = useState(false);
  const [grnForm, setGrnForm] = useState({ asnNumber: 'ASN-2026-4422', receivedQty: '1200', acceptedQty: '1190', rejectedQty: '10', dockCode: 'D-03' });

  const clientName = (id: number) => clients.find((c) => c.clientId === id)?.clientName ?? '—';

  const handleCreateGRN = (e: React.FormEvent) => {
    e.preventDefault();
    const rec = Number(grnForm.receivedQty) || 0;
    const acc = Number(grnForm.acceptedQty) || 0;
    const rej = Number(grnForm.rejectedQty) || 0;
    const grnNo = `GRN-2026-${5110 + goodsReceipts.length}`;
    dispatch(
      createGoodsReceipt({
        goodsReceiptId: goodsReceipts.length + 1,
        grnNumber: grnNo,
        asnNumber: grnForm.asnNumber,
        poNumber: 'PO-2026-8819',
        clientId: 1,
        warehouseId: 1,
        dockCode: grnForm.dockCode,
        vehicleNumber: 'GJ-05-BT-4120',
        receiptDate: new Date().toISOString(),
        expectedQty: rec,
        receivedQty: rec,
        acceptedQty: acc,
        rejectedQty: rej,
        pendingQty: Math.max(0, rec - acc - rej),
        status: rej > 0 ? 'QC Pending' : 'Posted',
      })
    );
    toast.success(`Goods Receipt ${grnNo} created`);
    setGrnModalOpen(false);
  };

  // --- QUALITY CONTROL ROUTES ---
  if (pathname.startsWith('/quality')) {
    if (pathname === '/quality/quarantine' || pathname === '/quality/ncr') {
      return (
        <div className="space-y-5">
          <PageHeader
            title={pathname === '/quality/ncr' ? 'Non-Conformance Reports (NCR)' : 'Quarantine Inventory'}
            subtitle="Isolated lots pending supplier return, rework, or scrap disposition."
          />
          <DataTable
            data={QUARANTINE_ITEMS}
            keyField="id"
            exportName="nexora-ncr"
            columns={[
              { key: 'ncrNumber', label: 'NCR #', mono: true },
              { key: 'clientId', label: 'Client', render: (r) => clientName(r.clientId) },
              { key: 'sku', label: 'SKU', mono: true },
              { key: 'batchNumber', label: 'Batch', mono: true },
              { key: 'binCode', label: 'Hold Bin', mono: true },
              { key: 'qty', label: 'Qty', align: 'right', mono: true },
              { key: 'reason', label: 'Non-Conformance Reason' },
              { key: 'severity', label: 'Severity', render: (r) => <StatusBadge status={r.severity === 'Major' ? 'Warning' : r.severity} /> },
              { key: 'disposition', label: 'Disposition' },
            ]}
          />
        </div>
      );
    }

    return (
      <div className="space-y-5">
        <PageHeader
          title={pathname === '/quality/dashboard' ? 'Quality Control Overview' : 'QC Inspections'}
          subtitle="AQL sampling queue, parameter checklists, and accept/reject dispositioning."
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <KPIWidget label="Active Inspections" value={String(qcInspections.length)} />
          <KPIWidget label="Pass Rate (30d)" value="98.4%" delta="+0.6%" deltaType="positive" />
          <KPIWidget label="Quarantine Units" value={String(QUARANTINE_ITEMS.reduce((s, x) => s + x.qty, 0))} deltaType="negative" />
          <KPIWidget label="Open NCRs" value={String(QUARANTINE_ITEMS.length)} />
        </div>
        <DataTable
          data={qcInspections}
          keyField="qcInspectionId"
          exportName="nexora-qc"
          onRowClick={(q) => setSelectedQc(q)}
          columns={[
            { key: 'inspectionNumber', label: 'QC #', mono: true },
            { key: 'grnNumber', label: 'GRN #', mono: true },
            { key: 'sku', label: 'SKU', mono: true },
            { key: 'productName', label: 'Product' },
            { key: 'batchNumber', label: 'Batch', mono: true },
            { key: 'sampleSize', label: 'Sample', align: 'right', mono: true },
            { key: 'acceptedQty', label: 'Accepted', align: 'right', mono: true },
            { key: 'rejectedQty', label: 'Rejected', align: 'right', mono: true },
            { key: 'inspector', label: 'Inspector' },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          ]}
        />

        <DetailDrawer
          open={Boolean(selectedQc)}
          onClose={() => setSelectedQc(null)}
          title={selectedQc ? `Inspection ${selectedQc.inspectionNumber}` : ''}
          subtitle={selectedQc ? `${selectedQc.sku} · Batch ${selectedQc.batchNumber}` : ''}
          footer={
            selectedQc && (
              <>
                <Button
                  variant="danger"
                  onClick={() => {
                    dispatch(updateQCStatus({ id: selectedQc.qcInspectionId, status: 'Failed' }));
                    toast.warning(`Inspection ${selectedQc.inspectionNumber} rejected — moved to Quarantine`);
                    setSelectedQc(null);
                  }}
                >
                  Reject Lot
                </Button>
                <Button
                  variant="primary"
                  onClick={() => {
                    dispatch(updateQCStatus({ id: selectedQc.qcInspectionId, status: 'Passed' }));
                    toast.success(`Inspection ${selectedQc.inspectionNumber} passed — Putaway task released`);
                    setSelectedQc(null);
                  }}
                >
                  Approve & Release Putaway
                </Button>
              </>
            )
          }
        >
          {selectedQc && (
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-3 gap-2">
                <div className="p-2.5 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-slate-500">Accepted</div>
                  <div className="text-base font-mono font-semibold text-teal-600">{selectedQc.acceptedQty}</div>
                </div>
                <div className="p-2.5 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-slate-500">Rejected</div>
                  <div className="text-base font-mono font-semibold text-red-600">{selectedQc.rejectedQty}</div>
                </div>
                <div className="p-2.5 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-slate-500">Hold</div>
                  <div className="text-base font-mono font-semibold text-amber-600">{selectedQc.holdQty}</div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  Inspection Checklist
                </h4>
                <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-md">
                  {selectedQc.checklist.map((item, idx) => (
                    <div key={idx} className="p-3 flex items-start justify-between gap-3">
                      <div>
                        <div className="font-medium text-slate-900 dark:text-slate-100">{item.parameter}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          Spec: {item.spec} · Measured: <span className="font-mono">{item.measured}</span>
                        </div>
                      </div>
                      {item.passed ? (
                        <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DetailDrawer>
      </div>
    );
  }

  // --- PUTAWAY ROUTES ---
  if (pathname.startsWith('/putaway')) {
    const showRecCards = pathname === '/putaway/recommendations' || pathname === '/putaway/dashboard';
    return (
      <div className="space-y-5">
        <PageHeader
          title={
            pathname === '/putaway/recommendations'
              ? 'Smart Bin Recommendations'
              : pathname === '/putaway/dashboard'
                ? 'Putaway Overview'
                : 'Putaway Task Queue'
          }
          subtitle="Algorithmic destination bin slotting matched by velocity, FEFO, weight, and client lanes."
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <KPIWidget label="Pending Tasks" value={String(putawayTasks.filter((t) => t.status !== 'Completed').length)} />
          <KPIWidget label="Avg Dock-to-Stock" value="2.8 hrs" delta="-18 min" deltaType="positive" />
          <KPIWidget label="Completed Today" value={String(putawayTasks.filter((t) => t.status === 'Completed').length + 34)} />
          <KPIWidget label="AMR Assisted" value="62%" />
        </div>

        {showRecCards && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {putawayTasks.map((t) => (
              <div key={t.putawayTaskId} className="surface-card p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-mono font-semibold text-slate-900 dark:text-slate-100">
                      {t.taskNumber} · {t.sku}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">{t.productName}</div>
                  </div>
                  <StatusBadge status={t.status} />
                </div>
                <div className="flex items-center gap-2 text-xs font-mono p-2.5 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <span className="text-slate-500">{t.sourceStagingBin}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">{t.recommendedBin}</span>
                  <span className="ml-auto text-slate-400">{t.qty} EA · {t.strategy}</span>
                </div>
                <p className="text-[11.5px] text-slate-600 dark:text-slate-400">
                  {t.recommendationReason}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    <span>Current bin load:</span>
                    <span className="font-mono font-medium">{t.binCapacityPct}%</span>
                  </div>
                  {t.status !== 'Completed' ? (
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => {
                        dispatch(completePutawayTask(t.putawayTaskId));
                        toast.success(`Putaway ${t.taskNumber} confirmed into ${t.recommendedBin}`);
                      }}
                    >
                      Confirm Putaway
                    </Button>
                  ) : (
                    <span className="text-xs text-teal-600 font-medium">Completed</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <DataTable
          data={putawayTasks}
          keyField="putawayTaskId"
          exportName="nexora-putaway"
          columns={[
            { key: 'taskNumber', label: 'Task #', mono: true },
            { key: 'grnNumber', label: 'GRN #', mono: true },
            { key: 'sku', label: 'SKU', mono: true },
            { key: 'qty', label: 'Qty', align: 'right', mono: true },
            { key: 'sourceStagingBin', label: 'Staging Bin', mono: true },
            { key: 'recommendedBin', label: 'Suggested Bin', mono: true },
            { key: 'strategy', label: 'Strategy' },
            { key: 'priority', label: 'Priority', render: (r) => <TaskPriorityIndicator priority={r.priority} /> },
            { key: 'assignedTo', label: 'Assigned To' },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          ]}
        />
      </div>
    );
  }

  // --- INBOUND ROUTES ---
  if (pathname === '/inbound/purchase-orders') {
    return (
      <div className="space-y-5">
        <PageHeader title="Purchase Orders" subtitle="Client supplier POs synced via ERP for inbound dock scheduling." />
        <DataTable
          data={PURCHASE_ORDERS}
          keyField="purchaseOrderId"
          exportName="nexora-po"
          filterOptions={{ label: 'Status', key: 'status', values: ['Open', 'ASN Created', 'Partially Received', 'Received'] }}
          columns={[
            { key: 'poNumber', label: 'PO #', mono: true },
            { key: 'clientId', label: 'Client', render: (r) => clientName(r.clientId) },
            { key: 'supplierName', label: 'Supplier' },
            { key: 'expectedDate', label: 'Expected', mono: true },
            { key: 'orderedQty', label: 'Ordered', align: 'right', mono: true, render: (r) => formatNumber(r.orderedQty) },
            { key: 'receivedQty', label: 'Received', align: 'right', mono: true, render: (r) => formatNumber(r.receivedQty) },
            { key: 'totalValue', label: 'Value', align: 'right', mono: true, render: (r) => formatCurrency(r.totalValue) },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          ]}
        />
      </div>
    );
  }

  if (pathname === '/inbound/appointments' || pathname === '/inbound/gate-in') {
    return (
      <div className="space-y-5">
        <PageHeader
          title={pathname === '/inbound/gate-in' ? 'Vehicle Gate-In & Dock Assignment' : 'Receiving Dock Appointments'}
          subtitle="Scheduled carrier slots, trailer check-in, and dock bay allocation."
        />
        <DataTable
          data={DOCK_APPOINTMENTS}
          keyField="appointmentId"
          exportName="nexora-docks"
          columns={[
            { key: 'dockCode', label: 'Dock', mono: true },
            { key: 'direction', label: 'Flow' },
            { key: 'asnNumber', label: 'Reference', mono: true },
            { key: 'carrier', label: 'Carrier' },
            { key: 'vehicleNumber', label: 'Vehicle #', mono: true },
            { key: 'driverName', label: 'Driver' },
            { key: 'slotStart', label: 'Slot', mono: true, render: (r) => `${r.slotStart}–${r.slotEnd}` },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          ]}
        />
      </div>
    );
  }

  if (pathname === '/inbound/goods-receipts') {
    return (
      <div className="space-y-5">
        <PageHeader
          title="Goods Receipts (GRN)"
          subtitle="Expected vs received, accepted, rejected, and pending quantities with discrepancy tracking."
          actions={
            <Button variant="primary" size="sm" onClick={() => setGrnModalOpen(true)}>
              <Plus className="w-3.5 h-3.5" /> Create GRN
            </Button>
          }
        />
        <DataTable
          data={goodsReceipts}
          keyField="goodsReceiptId"
          exportName="nexora-grn"
          columns={[
            { key: 'grnNumber', label: 'GRN #', mono: true },
            { key: 'asnNumber', label: 'ASN #', mono: true },
            { key: 'clientId', label: 'Client', render: (r) => clientName(r.clientId) },
            { key: 'dockCode', label: 'Dock', mono: true },
            { key: 'expectedQty', label: 'Expected', align: 'right', mono: true },
            { key: 'receivedQty', label: 'Received', align: 'right', mono: true },
            { key: 'acceptedQty', label: 'Accepted', align: 'right', mono: true },
            { key: 'rejectedQty', label: 'Rejected', align: 'right', mono: true },
            { key: 'pendingQty', label: 'Pending', align: 'right', mono: true },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          ]}
        />

        <ModalDialog
          open={grnModalOpen}
          onClose={() => setGrnModalOpen(false)}
          title="Create Goods Receipt Note (GRN)"
          footer={
            <>
              <Button variant="secondary" onClick={() => setGrnModalOpen(false)}>Cancel</Button>
              <Button variant="primary" type="submit" form="grn-form">Post GRN</Button>
            </>
          }
        >
          <form id="grn-form" onSubmit={handleCreateGRN} className="grid grid-cols-2 gap-3">
            <FormField label="ASN Reference" required>
              <input required className={inputCls} value={grnForm.asnNumber} onChange={(e) => setGrnForm({ ...grnForm, asnNumber: e.target.value })} />
            </FormField>
            <FormField label="Receiving Dock">
              <input className={inputCls} value={grnForm.dockCode} onChange={(e) => setGrnForm({ ...grnForm, dockCode: e.target.value })} />
            </FormField>
            <FormField label="Received Qty">
              <input type="number" className={inputCls} value={grnForm.receivedQty} onChange={(e) => setGrnForm({ ...grnForm, receivedQty: e.target.value })} />
            </FormField>
            <FormField label="Accepted Qty">
              <input type="number" className={inputCls} value={grnForm.acceptedQty} onChange={(e) => setGrnForm({ ...grnForm, acceptedQty: e.target.value })} />
            </FormField>
            <FormField label="Rejected Qty">
              <input type="number" className={inputCls} value={grnForm.rejectedQty} onChange={(e) => setGrnForm({ ...grnForm, rejectedQty: e.target.value })} />
            </FormField>
          </form>
        </ModalDialog>
      </div>
    );
  }

  // Default: ASN Schedule with Visual Inbound Process Tracker
  return (
    <div className="space-y-5">
      <PageHeader
        title="Advance Shipment Notices (ASN)"
        subtitle="Track incoming trailers from vendor dispatch through dock unloading, QC, and GRN posting."
        actions={
          <Button variant="primary" size="sm" onClick={() => setGrnModalOpen(true)}>
            <Plus className="w-3.5 h-3.5" /> Create GRN
          </Button>
        }
      />

      {/* Visual Inbound Process Tracker */}
      <div className="surface-card p-4">
        <div className="flex items-center justify-between text-xs mb-3">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            Inbound Pipeline · ASN-2026-4418
          </span>
          <span className="font-mono text-slate-500">Dock D-01 · MH-14-HG-8821</span>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {INBOUND_STEPS.map((step, i) => {
            const done = i < 4;
            const active = i === 4;
            return (
              <div
                key={step}
                className={cn(
                  'p-2.5 rounded-md border text-xs',
                  done
                    ? 'bg-teal-50/70 dark:bg-teal-950/30 border-teal-300 dark:border-teal-800 text-teal-800 dark:text-teal-300'
                    : active
                      ? 'bg-indigo-50/70 dark:bg-indigo-950/35 border-indigo-400 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300 font-semibold'
                      : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-400'
                )}
              >
                <div className="font-mono text-[10px] opacity-75">Step {i + 1}</div>
                <div className="mt-0.5 truncate">{step}</div>
              </div>
            );
          })}
        </div>
      </div>

      <DataTable
        data={ASNS}
        keyField="asnId"
        exportName="nexora-asn"
        onRowClick={(a) => setSelectedAsn(a)}
        columns={[
          { key: 'asnNumber', label: 'ASN #', mono: true },
          { key: 'poNumber', label: 'PO #', mono: true },
          { key: 'clientId', label: 'Client', render: (r) => clientName(r.clientId) },
          { key: 'carrier', label: 'Carrier' },
          { key: 'vehicleNumber', label: 'Vehicle', mono: true },
          { key: 'expectedArrival', label: 'ETA', mono: true, render: (r) => formatDateTime(r.expectedArrival) },
          { key: 'expectedQty', label: 'Expected', align: 'right', mono: true },
          { key: 'receivedQty', label: 'Received', align: 'right', mono: true },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
        ]}
      />

      <DetailDrawer
        open={Boolean(selectedAsn)}
        onClose={() => setSelectedAsn(null)}
        title={selectedAsn?.asnNumber ?? ''}
        subtitle={selectedAsn ? `${selectedAsn.poNumber} · ${selectedAsn.carrier}` : ''}
      >
        {selectedAsn && (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2.5 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-slate-500">Expected Qty</div>
                <div className="text-base font-mono font-semibold">{formatNumber(selectedAsn.expectedQty)}</div>
              </div>
              <div className="p-2.5 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-slate-500">Received Qty</div>
                <div className="text-base font-mono font-semibold">{formatNumber(selectedAsn.receivedQty)}</div>
              </div>
              <div className="p-2.5 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-slate-500">Accepted</div>
                <div className="text-base font-mono font-semibold text-teal-600">{formatNumber(selectedAsn.acceptedQty)}</div>
              </div>
              <div className="p-2.5 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-slate-500">Rejected</div>
                <div className="text-base font-mono font-semibold text-red-600">{formatNumber(selectedAsn.rejectedQty)}</div>
              </div>
            </div>
            <dl className="divide-y divide-slate-100 dark:divide-slate-800">
              <div className="py-2 flex justify-between"><dt className="text-slate-500">Dock Bay</dt><dd className="font-mono">{selectedAsn.dockCode ?? 'Unassigned'}</dd></div>
              <div className="py-2 flex justify-between"><dt className="text-slate-500">Vehicle</dt><dd className="font-mono">{selectedAsn.vehicleNumber}</dd></div>
              <div className="py-2 flex justify-between"><dt className="text-slate-500">Pallets</dt><dd className="font-mono">{selectedAsn.pallets}</dd></div>
              <div className="py-2 flex justify-between"><dt className="text-slate-500">Status</dt><dd><StatusBadge status={selectedAsn.status} /></dd></div>
            </dl>
          </div>
        )}
      </DetailDrawer>

      <ModalDialog
        open={grnModalOpen}
        onClose={() => setGrnModalOpen(false)}
        title="Create Goods Receipt Note (GRN)"
        footer={
          <>
            <Button variant="secondary" onClick={() => setGrnModalOpen(false)}>Cancel</Button>
            <Button variant="primary" type="submit" form="grn-asn-form">Post GRN</Button>
          </>
        }
      >
        <form id="grn-asn-form" onSubmit={handleCreateGRN} className="grid grid-cols-2 gap-3">
          <FormField label="ASN Reference" required>
            <input required className={inputCls} value={grnForm.asnNumber} onChange={(e) => setGrnForm({ ...grnForm, asnNumber: e.target.value })} />
          </FormField>
          <FormField label="Receiving Dock">
            <input className={inputCls} value={grnForm.dockCode} onChange={(e) => setGrnForm({ ...grnForm, dockCode: e.target.value })} />
          </FormField>
          <FormField label="Received Qty">
            <input type="number" className={inputCls} value={grnForm.receivedQty} onChange={(e) => setGrnForm({ ...grnForm, receivedQty: e.target.value })} />
          </FormField>
          <FormField label="Accepted Qty">
            <input type="number" className={inputCls} value={grnForm.acceptedQty} onChange={(e) => setGrnForm({ ...grnForm, acceptedQty: e.target.value })} />
          </FormField>
          <FormField label="Rejected Qty">
            <input type="number" className={inputCls} value={grnForm.rejectedQty} onChange={(e) => setGrnForm({ ...grnForm, rejectedQty: e.target.value })} />
          </FormField>
        </form>
      </ModalDialog>
    </div>
  );
}
