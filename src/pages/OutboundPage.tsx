import { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Plus, ScanBarcode, CheckCircle2, Truck } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/src/store';
import {
  allocateSalesOrder,
  createPickingWave,
  releasePickingWave,
  confirmPickTask,
  updatePackingStatus,
  dispatchShipment,
} from '@/src/store/wmsSlice';
import {
  PageHeader,
  Button,
  KPIWidget,
  StatusBadge,
  TaskPriorityIndicator,
  Tabs,
  FormField,
  inputCls,
} from '@/src/components/ui/primitives';
import { DataTable } from '@/src/components/ui/DataTable';
import { DetailDrawer } from '@/src/components/ui/Overlay';
import { RETURN_ORDERS } from '@/src/data/mockData';
import type { Shipment } from '@/src/types/wms';
import { formatCurrency, formatNumber, formatDateTime, cn } from '@/src/lib/utils';
import { toast } from 'sonner';

export default function OutboundPage() {
  const { id } = useParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { salesOrders, pickingWaves, pickTasks, packingOrders, shipments, clients } = useAppSelector(
    (s) => s.wms
  );

  const [orderTab, setOrderTab] = useState<'overview' | 'items' | 'allocation' | 'picking' | 'packing' | 'shipment' | 'timeline'>('overview');
  const [scanCode, setScanCode] = useState('');
  const [selectedShip, setSelectedShip] = useState<Shipment | null>(null);

  const clientName = (cid: number) => clients.find((c) => c.clientId === cid)?.clientName ?? '—';

  // --- RETURNS ---
  if (pathname.startsWith('/returns')) {
    return (
      <div className="space-y-5">
        <PageHeader title="Returns Management (RMA)" subtitle="Reverse logistics authorization, receiving, inspection, and restock/scrap disposition." />
        <DataTable
          data={RETURN_ORDERS}
          keyField="returnId"
          exportName="nexora-returns"
          columns={[
            { key: 'rmaNumber', label: 'RMA #', mono: true },
            { key: 'originalOrderNumber', label: 'Original SO', mono: true },
            { key: 'clientId', label: 'Client', render: (r) => clientName(r.clientId) },
            { key: 'customerName', label: 'Customer' },
            { key: 'sku', label: 'SKU', mono: true },
            { key: 'returnQty', label: 'Qty', align: 'right', mono: true },
            { key: 'reason', label: 'Reason' },
            { key: 'disposition', label: 'Disposition' },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          ]}
        />
      </div>
    );
  }

  // --- SHIPPING & DISPATCH ---
  if (pathname.startsWith('/shipping')) {
    return (
      <div className="space-y-5">
        <PageHeader
          title="Shipping & Dispatch"
          subtitle="Carrier manifests, dock loading, gate-out dispatch, and live tracking timelines."
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <KPIWidget label="Active Shipments" value={String(shipments.length)} />
          <KPIWidget label="Total Cartons" value={String(shipments.reduce((s, x) => s + x.cartons, 0))} />
          <KPIWidget label="Total Weight" value={`${shipments.reduce((s, x) => s + x.weightKg, 0).toFixed(0)} kg`} />
          <KPIWidget label="On-Time Delivery" value="98.1%" deltaType="positive" />
        </div>
        <DataTable
          data={shipments}
          keyField="shipmentId"
          exportName="nexora-shipments"
          onRowClick={(s) => setSelectedShip(s)}
          columns={[
            { key: 'shipmentNumber', label: 'Shipment #', mono: true },
            { key: 'manifestNumber', label: 'Manifest', mono: true },
            { key: 'orderNumber', label: 'Order #', mono: true },
            { key: 'carrier', label: 'Carrier' },
            { key: 'awbNumber', label: 'AWB #', mono: true },
            { key: 'dockCode', label: 'Dock', mono: true },
            { key: 'cartons', label: 'Cartons', align: 'right', mono: true },
            { key: 'destination', label: 'Destination' },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            {
              key: 'act',
              label: '',
              sortable: false,
              align: 'right',
              render: (r) =>
                r.status === 'Loading' || r.status === 'Ready' ? (
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      dispatch(dispatchShipment(r.shipmentId));
                      toast.success(`Shipment ${r.shipmentNumber} dispatched from ${r.dockCode}`);
                    }}
                  >
                    <Truck className="w-3.5 h-3.5" /> Dispatch
                  </Button>
                ) : null,
            },
          ]}
        />
        <DetailDrawer
          open={Boolean(selectedShip)}
          onClose={() => setSelectedShip(null)}
          title={selectedShip ? `Shipment ${selectedShip.shipmentNumber}` : ''}
          subtitle={selectedShip ? `${selectedShip.carrier} · AWB ${selectedShip.awbNumber}` : ''}
        >
          {selectedShip && (
            <div className="space-y-5 text-xs">
              <div className="p-3 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                <div className="text-slate-500">Destination</div>
                <div className="font-semibold text-slate-900 dark:text-slate-100">{selectedShip.destination}</div>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-900 dark:text-slate-100">Tracking Timeline</h4>
                <div className="space-y-3 border-l border-slate-200 dark:border-slate-700 pl-4 ml-1.5">
                  {selectedShip.trackingEvents.map((ev, i) => (
                    <div key={i} className="relative">
                      <span
                        className={cn(
                          'absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full border-2',
                          ev.done
                            ? 'bg-teal-500 border-teal-500'
                            : 'bg-white dark:bg-[#111827] border-slate-300 dark:border-slate-600'
                        )}
                      />
                      <div className="flex items-center justify-between">
                        <span className={cn('font-medium', ev.done ? 'text-slate-900 dark:text-slate-100' : 'text-slate-400')}>
                          {ev.event}
                        </span>
                        <span className="font-mono text-[11px] text-slate-400">{ev.timestamp}</span>
                      </div>
                      <div className="text-[11px] text-slate-500">{ev.location}</div>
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

  // --- PACKING ---
  if (pathname.startsWith('/packing')) {
    return (
      <div className="space-y-5">
        <PageHeader title="Packing & Cartonization" subtitle="Pack station execution, carton recommendations, weights, and shipping labels." />
        <DataTable
          data={packingOrders}
          keyField="packingOrderId"
          exportName="nexora-packing"
          columns={[
            { key: 'packNumber', label: 'Pack #', mono: true },
            { key: 'orderNumber', label: 'Order #', mono: true },
            { key: 'stationCode', label: 'Station', mono: true },
            { key: 'operator', label: 'Operator' },
            { key: 'itemCount', label: 'Units', align: 'right', mono: true },
            { key: 'cartonCount', label: 'Cartons', align: 'right', mono: true },
            { key: 'suggestedCarton', label: 'Recommended Box' },
            { key: 'weightKg', label: 'Weight (kg)', align: 'right', mono: true },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            {
              key: 'act',
              label: '',
              sortable: false,
              align: 'right',
              render: (r) =>
                r.status !== 'Labeled' ? (
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => {
                      dispatch(updatePackingStatus({ packingOrderId: r.packingOrderId, status: 'Labeled' }));
                      toast.success(`Cartons labeled for ${r.orderNumber}`);
                    }}
                  >
                    Print Label
                  </Button>
                ) : null,
            },
          ]}
        />
      </div>
    );
  }

  // --- PICKING ---
  if (pathname.startsWith('/picking')) {
    const activeTask = pickTasks.find((t) => t.status !== 'Picked') ?? pickTasks[0];
    return (
      <div className="space-y-5">
        <PageHeader
          title={pathname === '/picking/execution' ? 'Scan-First Pick Execution' : 'Pick Task Queue'}
          subtitle="RF barcode verification, short-pick handling, and zone-sequenced operator picking."
        />

        {pathname === '/picking/execution' && activeTask && (
          <div className="surface-card p-5 max-w-2xl space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                  {activeTask.taskNumber} · Wave {activeTask.waveNumber}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                  {activeTask.productName}
                </h3>
              </div>
              <TaskPriorityIndicator priority={activeTask.priority} />
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-slate-500">Go To Bin</div>
                <div className="text-base font-mono font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                  {activeTask.sourceBin}
                </div>
              </div>
              <div className="p-3 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-slate-500">Required Qty</div>
                <div className="text-base font-mono font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                  {activeTask.requiredQty} EA
                </div>
              </div>
              <div className="p-3 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-slate-500">Expected EAN</div>
                <div className="text-sm font-mono font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                  {activeTask.barcode}
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <div className="flex-1">
                <FormField label="Scan Barcode or Enter Manually">
                  <div className="relative">
                    <ScanBarcode className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      className={cn(inputCls, 'pl-9 font-mono')}
                      placeholder={activeTask.barcode}
                      value={scanCode}
                      onChange={(e) => setScanCode(e.target.value)}
                    />
                  </div>
                </FormField>
              </div>
              <div className="flex items-end">
                <Button
                  variant="primary"
                  onClick={() => {
                    dispatch(
                      confirmPickTask({
                        pickTaskId: activeTask.pickTaskId,
                        pickedQty: activeTask.requiredQty,
                      })
                    );
                    setScanCode('');
                    toast.success(`Verified & confirmed pick ${activeTask.taskNumber}`, {
                      description: `${activeTask.requiredQty} EA picked from ${activeTask.sourceBin}`,
                    });
                  }}
                >
                  <CheckCircle2 className="w-4 h-4" /> Confirm Pick
                </Button>
              </div>
            </div>
          </div>
        )}

        <DataTable
          data={pickTasks}
          keyField="pickTaskId"
          exportName="nexora-pick-tasks"
          columns={[
            { key: 'taskNumber', label: 'Pick Task', mono: true },
            { key: 'waveNumber', label: 'Wave #', mono: true },
            { key: 'orderNumber', label: 'Order #', mono: true },
            { key: 'sku', label: 'SKU', mono: true },
            { key: 'sourceBin', label: 'Bin', mono: true },
            { key: 'requiredQty', label: 'Req', align: 'right', mono: true },
            { key: 'pickedQty', label: 'Picked', align: 'right', mono: true },
            { key: 'shortQty', label: 'Short', align: 'right', mono: true },
            { key: 'assignedOperator', label: 'Operator' },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          ]}
        />
      </div>
    );
  }

  // --- WAVE PLANNING ---
  if (pathname.startsWith('/outbound/waves')) {
    return (
      <div className="space-y-5">
        <PageHeader
          title="Wave Planning"
          subtitle="Group sales orders into batch, zone, or wave picking releases balanced by operator workload."
          actions={
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                const waveNo = `WV-2026-${1045 + pickingWaves.length}`;
                dispatch(
                  createPickingWave({
                    pickingWaveId: pickingWaves.length + 1,
                    waveNumber: waveNo,
                    warehouseId: 1,
                    clientId: 1,
                    strategy: 'Batch Picking',
                    orderCount: 4,
                    orderNumbers: ['SO-2026-9841', 'SO-2026-9850'],
                    totalLines: 14,
                    totalUnits: 640,
                    pickedUnits: 0,
                    estimatedMinutes: 32,
                    assignedOperators: 3,
                    priority: 'High',
                    scheduledAt: new Date().toISOString(),
                    status: 'Draft',
                  })
                );
                toast.success(`Created picking wave ${waveNo}`);
              }}
            >
              <Plus className="w-3.5 h-3.5" /> Create Wave
            </Button>
          }
        />

        <DataTable
          data={pickingWaves}
          keyField="pickingWaveId"
          exportName="nexora-waves"
          columns={[
            { key: 'waveNumber', label: 'Wave #', mono: true },
            { key: 'strategy', label: 'Strategy' },
            { key: 'orderCount', label: 'Orders', align: 'right', mono: true },
            { key: 'totalUnits', label: 'Total Units', align: 'right', mono: true },
            { key: 'pickedUnits', label: 'Picked', align: 'right', mono: true },
            { key: 'estimatedMinutes', label: 'Est. Time', align: 'right', mono: true, render: (r) => `${r.estimatedMinutes} min` },
            { key: 'assignedOperators', label: 'Operators', align: 'center', mono: true },
            { key: 'priority', label: 'Priority', render: (r) => <TaskPriorityIndicator priority={r.priority} /> },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            {
              key: 'act',
              label: '',
              sortable: false,
              align: 'right',
              render: (r) =>
                r.status === 'Draft' ? (
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => {
                      dispatch(releasePickingWave(r.pickingWaveId));
                      toast.success(`Wave ${r.waveNumber} released to pick floor`);
                    }}
                  >
                    Release
                  </Button>
                ) : null,
            },
          ]}
        />
      </div>
    );
  }

  // --- SALES ORDER DETAIL ---
  if (id) {
    const order = salesOrders.find((o) => o.salesOrderId === Number(id)) ?? salesOrders[0];
    return (
      <div className="space-y-5">
        <PageHeader
          title={`Order ${order.orderNumber}`}
          meta={`${clientName(order.clientId)} · ${order.channel}`}
          subtitle={`${order.customerName} — ${order.destinationCity}`}
          actions={
            <>
              <Button size="sm" variant="secondary" onClick={() => navigate('/outbound/orders')}>
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </Button>
              {order.allocatedQty < order.orderedQty && (
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => {
                    dispatch(allocateSalesOrder(order.salesOrderId));
                    toast.success(`Allocated 100% inventory for ${order.orderNumber}`);
                  }}
                >
                  Allocate Stock
                </Button>
              )}
            </>
          }
        />

        <Tabs
          active={orderTab}
          onChange={setOrderTab}
          tabs={[
            { id: 'overview', label: 'Overview' },
            { id: 'items', label: 'Items', count: order.items.length },
            { id: 'allocation', label: 'Allocation' },
            { id: 'picking', label: 'Picking' },
            { id: 'packing', label: 'Packing' },
            { id: 'shipment', label: 'Shipment' },
            { id: 'timeline', label: 'Timeline' },
          ]}
        />

        {orderTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="surface-card p-5 text-xs">
              <h3 className="text-sm font-semibold mb-3 text-slate-900 dark:text-slate-100">Order Metadata</h3>
              <dl className="divide-y divide-slate-100 dark:divide-slate-800">
                <div className="py-2 flex justify-between"><dt className="text-slate-500">Status</dt><dd><StatusBadge status={order.status} /></dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">Priority</dt><dd><TaskPriorityIndicator priority={order.priority} /></dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">Order Value</dt><dd className="font-mono">{formatCurrency(order.orderValue)}</dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">SLA Cutoff</dt><dd className="font-mono">{formatDateTime(order.slaCutoff)}</dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">Customer</dt><dd className="font-medium">{order.customerName}</dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">Destination</dt><dd>{order.destinationCity}</dd></div>
              </dl>
            </div>
            <div className="surface-card p-5 text-xs space-y-3">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Fulfillment Progress</h3>
              <div className="space-y-2.5">
                {[
                  { label: 'Allocated', cur: order.allocatedQty, tot: order.orderedQty },
                  { label: 'Picked', cur: order.pickedQty, tot: order.orderedQty },
                  { label: 'Packed', cur: order.packedQty, tot: order.orderedQty },
                ].map((m) => (
                  <div key={m.label}>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-500">{m.label}</span>
                      <span className="font-mono">{m.cur} / {m.tot}</span>
                    </div>
                    <div className="h-2 rounded-[3px] bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div className="h-full bg-indigo-500" style={{ width: `${Math.round((m.cur / Math.max(1, m.tot)) * 100)}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {orderTab !== 'overview' && (
          <DataTable
            data={order.items}
            keyField="sku"
            columns={[
              { key: 'sku', label: 'SKU', mono: true },
              { key: 'productName', label: 'Product' },
              { key: 'binCode', label: 'Allocated Bin', mono: true },
              { key: 'orderedQty', label: 'Ordered', align: 'right', mono: true },
              { key: 'allocatedQty', label: 'Allocated', align: 'right', mono: true },
              { key: 'pickedQty', label: 'Picked', align: 'right', mono: true },
              { key: 'unitPrice', label: 'Unit Price', align: 'right', mono: true, render: (r) => formatCurrency(r.unitPrice) },
            ]}
          />
        )}
      </div>
    );
  }

  // --- SALES ORDERS LIST / ALLOCATION / EXCEPTIONS ---
  const filteredOrders =
    pathname === '/outbound/exceptions'
      ? salesOrders.filter((o) => o.status === 'Shortage' || o.status === 'Partially Allocated')
      : salesOrders;

  return (
    <div className="space-y-5">
      <PageHeader
        title={
          pathname === '/outbound/allocation'
            ? 'Allocation Engine'
            : pathname === '/outbound/exceptions'
              ? 'Shortage Exceptions'
              : 'Sales Orders'
        }
        subtitle="Multi-channel B2B & e-commerce outbound orders with real-time ATP reservation."
      />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KPIWidget label="Total Orders" value={String(salesOrders.length)} />
        <KPIWidget label="Ready to Ship" value={String(salesOrders.filter((o) => o.status === 'Ready to Ship').length)} deltaType="positive" />
        <KPIWidget label="Shortage / Partial" value={String(salesOrders.filter((o) => o.status === 'Shortage' || o.status === 'Partially Allocated').length)} deltaType="negative" />
        <KPIWidget label="Total Value" value={formatCurrency(salesOrders.reduce((s, o) => s + o.orderValue, 0))} />
      </div>

      <DataTable
        data={filteredOrders}
        keyField="salesOrderId"
        exportName="nexora-sales-orders"
        onRowClick={(o) => navigate(`/outbound/orders/${o.salesOrderId}`)}
        filterOptions={{
          label: 'Status',
          key: 'status',
          values: ['Allocated', 'Picking', 'Ready to Ship', 'Shortage', 'Dispatched'],
        }}
        columns={[
          { key: 'orderNumber', label: 'Order #', mono: true },
          { key: 'clientId', label: 'Client', render: (r) => clientName(r.clientId) },
          { key: 'customerName', label: 'Customer' },
          { key: 'destinationCity', label: 'City' },
          { key: 'priority', label: 'Priority', render: (r) => <TaskPriorityIndicator priority={r.priority} /> },
          { key: 'orderedQty', label: 'Ordered', align: 'right', mono: true, render: (r) => formatNumber(r.orderedQty) },
          { key: 'allocatedQty', label: 'Allocated', align: 'right', mono: true, render: (r) => formatNumber(r.allocatedQty) },
          { key: 'orderValue', label: 'Value', align: 'right', mono: true, render: (r) => formatCurrency(r.orderValue) },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          {
            key: 'act',
            label: '',
            sortable: false,
            align: 'right',
            render: (r) =>
              r.allocatedQty < r.orderedQty ? (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={(e) => {
                    e.stopPropagation();
                    dispatch(allocateSalesOrder(r.salesOrderId));
                    toast.success(`Allocated ${r.orderNumber}`);
                  }}
                >
                  Allocate
                </Button>
              ) : null,
          },
        ]}
      />
    </div>
  );
}
