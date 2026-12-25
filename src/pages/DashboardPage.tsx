import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import {
  ArrowRight,
  AlertTriangle,
  Cpu,
  Clock,
  RefreshCw,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/src/store';
import { setDateRange } from '@/src/store/appSlice';
import {
  PageHeader,
  KPIWidget,
  ChartPanel,
  StatusBadge,
  TaskPriorityIndicator,
  Button,
} from '@/src/components/ui/primitives';
import { DetailDrawer } from '@/src/components/ui/Overlay';
import { WarehouseIsometric3D } from '@/src/components/visuals/WarehouseIsometric3D';
import {
  INBOUND_OUTBOUND_SERIES,
  ORDER_FULFILLMENT_SERIES,
  EQUIPMENT,
  AUDIT_LOGS,
  SLA_CONFIGS,
  WAREHOUSE_ZONES,
} from '@/src/data/mockData';
import { formatCompactCurrency, formatNumber } from '@/src/lib/utils';
import { toast } from 'sonner';

export default function DashboardPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { theme, dateRange, selectedWarehouseId } = useAppSelector((s) => s.app);
  const {
    clients,
    warehouses,
    goodsReceipts,
    putawayTasks,
    salesOrders,
    pickTasks,
    shipments,
    warehouseTasks,
  } = useAppSelector((s) => s.wms);

  const [selectedRack, setSelectedRack] = useState<{
    id: string;
    zoneLabel: string;
    occupancy: number;
    client: string;
    storageType: string;
    skuSample: string;
    bins: number;
    occupiedBins: number;
  } | null>(null);

  const activeWarehouse =
    selectedWarehouseId === 'all'
      ? null
      : warehouses.find((w) => w.warehouseId === selectedWarehouseId) ?? warehouses[0];

  const totalUnits = clients.reduce((sum, c) => sum + c.inventoryUnits, 0);
  const totalValue = clients.reduce((sum, c) => sum + c.inventoryValue, 0);
  const totalCapacity = warehouses.reduce((s, w) => s + w.palletCapacity, 0);
  const totalUtilized = warehouses.reduce((s, w) => s + w.utilizedPallets, 0);
  const utilPct = ((totalUtilized / totalCapacity) * 100).toFixed(1);

  const pendingInbound = goodsReceipts.filter((g) => g.status !== 'Posted').length;
  const pendingPutaway = putawayTasks.filter((t) => t.status !== 'Completed').length;
  const openOrders = salesOrders.filter((o) => o.status !== 'Dispatched').length;
  const pendingPicking = pickTasks.filter((t) => t.status !== 'Picked').length;
  const pendingDispatch = shipments.filter((s) => s.status === 'Ready' || s.status === 'Loading').length;

  const isDark = theme === 'dark';
  const gridColor = isDark ? '#1E293B' : '#E2E8F0';
  const tickColor = isDark ? '#94A3B8' : '#64748B';
  const tooltipStyle = {
    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
    border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
    borderRadius: 6,
    fontSize: 12,
    color: isDark ? '#F1F5F9' : '#0F172A',
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Control Tower"
        meta={activeWarehouse ? `${activeWarehouse.warehouseCode} · ${activeWarehouse.city}` : 'All Facilities (3)'}
        subtitle="Multi-client 3PL operations, live spatial capacity, and fulfillment exceptions."
        actions={
          <>
            <div className="flex items-center gap-0.5 bg-slate-100 dark:bg-slate-800/80 p-0.5 rounded-md">
              {(['today', '7d', '30d', '90d'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => dispatch(setDateRange(r))}
                  className={`px-2.5 py-1 text-xs font-medium rounded-[4px] uppercase cursor-pointer transition-colors ${
                    dateRange === r
                      ? 'bg-white dark:bg-[#111827] text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
            <Button
              size="sm"
              variant="secondary"
              onClick={() =>
                toast.success('Control Tower refreshed', {
                  description: 'All warehouse snapshots synchronized.',
                })
              }
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Refresh
            </Button>
          </>
        }
      />

      {/* Executive KPI Grid — 10 core metrics in 2 clean balanced rows */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <KPIWidget
          label="Total Clients"
          value={String(clients.length)}
          delta="+1 QoQ"
          deltaType="positive"
          hint="3 active · 1 onboarding"
          onClick={() => navigate('/clients')}
        />
        <KPIWidget
          label="Active Warehouses"
          value={String(warehouses.length)}
          delta={`${utilPct}% cap`}
          deltaType="neutral"
          hint={`${formatNumber(totalUtilized)} / ${formatNumber(totalCapacity)} pallets`}
          onClick={() => navigate('/warehouses')}
        />
        <KPIWidget
          label="Total Inventory Units"
          value={formatNumber(totalUnits)}
          delta="+4.2%"
          deltaType="positive"
          hint="Across 12 active zones"
          onClick={() => navigate('/inventory/stock')}
        />
        <KPIWidget
          label="Inventory Value"
          value={formatCompactCurrency(totalValue, 'INR')}
          delta="+2.8%"
          deltaType="positive"
          hint="Weighted FIFO valuation"
          onClick={() => navigate('/inventory/overview')}
        />
        <KPIWidget
          label="Inventory Accuracy"
          value="99.6%"
          delta="+0.2%"
          deltaType="positive"
          hint="Target ≥ 99.2% SLA"
          onClick={() => navigate('/inventory/cycle-count')}
        />
        <KPIWidget
          label="Pending Inbound"
          value={String(pendingInbound)}
          delta="2 at dock"
          deltaType="neutral"
          hint="ASN & GRN in progress"
          onClick={() => navigate('/inbound/goods-receipts')}
        />
        <KPIWidget
          label="Pending Putaway"
          value={String(pendingPutaway)}
          delta="1 critical"
          deltaType="negative"
          hint="Awaiting bin drop"
          onClick={() => navigate('/putaway/tasks')}
        />
        <KPIWidget
          label="Open Orders"
          value={String(openOrders)}
          delta="1 shortage"
          deltaType="negative"
          hint="213 total active lines"
          onClick={() => navigate('/outbound/orders')}
        />
        <KPIWidget
          label="Pending Picking"
          value={String(pendingPicking)}
          delta="3 active waves"
          deltaType="neutral"
          hint="Scan-verified pick queue"
          onClick={() => navigate('/picking/tasks')}
        />
        <KPIWidget
          label="Pending Dispatch"
          value={String(pendingDispatch)}
          delta="D-05 loading"
          deltaType="neutral"
          hint="Manifested outbound"
          onClick={() => navigate('/shipping/shipments')}
        />
      </div>

      {/* Main Focal Anchor: 3D Isometric Warehouse Digital Twin + Capacity Breakdown */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <div className="xl:col-span-8 surface-card overflow-hidden flex flex-col">
          <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h2 className="text-[14px] font-semibold text-slate-900 dark:text-slate-100">
                Isometric 3D Warehouse Digital Twin
              </h2>
              <p className="text-[11.5px] text-slate-500 dark:text-slate-400">
                {activeWarehouse?.warehouseName ?? 'Pune Distribution Center'} · Live rack occupancy, client zones, and AMR fleet lanes
              </p>
            </div>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => navigate(`/warehouses/${activeWarehouse?.warehouseId ?? 1}/layout`)}
            >
              Open Layout Builder
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>
          <div className="flex-1 min-h-[380px]">
            <WarehouseIsometric3D
              darkMode={isDark}
              warehouseCode={activeWarehouse?.warehouseCode ?? 'WH-PNQ-01'}
              onSelectRack={(rack) => setSelectedRack(rack)}
            />
          </div>
        </div>

        {/* Right: Zone Capacity + Live Equipment Health */}
        <div className="xl:col-span-4 flex flex-col gap-4">
          <ChartPanel
            title="Zone Utilization"
            subtitle="Occupied vs total storage bins"
            actions={
              <button
                type="button"
                onClick={() => navigate('/warehouses/1/layout')}
                className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                Inspect
              </button>
            }
          >
            <div className="space-y-3">
              {WAREHOUSE_ZONES.slice(0, 5).map((z) => {
                const pct = Math.round((z.occupiedBins / z.totalBins) * 100);
                return (
                  <div key={z.zoneId} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-800 dark:text-slate-200 truncate pr-2">
                        {z.zoneCode} · {z.storageType}
                      </span>
                      <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                        {pct}% ({z.occupiedBins}/{z.totalBins})
                      </span>
                    </div>
                    <div className="h-2 rounded-[3px] bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-[3px] transition-all duration-300"
                        style={{
                          width: `${pct}%`,
                          backgroundColor:
                            pct >= 90 ? '#EF4444' : pct >= 75 ? '#6366F1' : z.color,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </ChartPanel>

          <ChartPanel
            title="Fleet & Equipment Health"
            subtitle="Automated systems · 1 active fault"
            actions={
              <button
                type="button"
                onClick={() => navigate('/equipment/dashboard')}
                className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                Monitor
              </button>
            }
          >
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {EQUIPMENT.slice(0, 5).map((eq) => (
                <div
                  key={eq.equipmentId}
                  className="flex items-center justify-between py-2 first:pt-0 last:pb-0 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Cpu className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <div className="min-w-0">
                      <div className="font-mono font-medium text-slate-900 dark:text-slate-100">
                        {eq.equipmentCode}
                        <span className="font-sans font-normal text-slate-400 ml-1.5">
                          {eq.equipmentType}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {eq.currentZone} · {eq.activeTask ?? 'Standby'}
                      </div>
                    </div>
                  </div>
                  <StatusBadge status={eq.status} />
                </div>
              ))}
            </div>
          </ChartPanel>
        </div>
      </div>

      {/* Analytics Row: Inbound vs Outbound + Order Fulfillment Funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartPanel
          title="Inbound vs Outbound Throughput"
          subtitle="Daily units received, shipped, and returned"
        >
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={INBOUND_OUTBOUND_SERIES} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="inbound" name="Inbound Units" fill="#14B8A6" radius={[3, 3, 0, 0]} />
                <Bar dataKey="outbound" name="Outbound Units" fill="#6366F1" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartPanel>

        <ChartPanel
          title="Intraday Order Fulfillment Curve"
          subtitle="Cumulative orders across allocation, pick, pack, and dispatch"
        >
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ORDER_FULFILLMENT_SERIES}>
                <defs>
                  <linearGradient id="gradAlloc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradDisp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#14B8A6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="hour" tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="allocated" name="Allocated" stroke="#6366F1" fill="url(#gradAlloc)" strokeWidth={2} />
                <Area type="monotone" dataKey="picked" name="Picked" stroke="#8B5CF6" fill="none" strokeWidth={1.7} strokeDasharray="4 3" />
                <Area type="monotone" dataKey="dispatched" name="Dispatched" stroke="#14B8A6" fill="url(#gradDisp)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartPanel>
      </div>

      {/* Bottom Operational Row: Task Queue + SLA Alerts + Activity Timeline */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <ChartPanel
          title="Priority Operational Tasks"
          subtitle="Orchestrated warehouse work queue with dependencies"
          className="xl:col-span-5"
          actions={
            <button
              type="button"
              onClick={() => navigate('/automation/tasks')}
              className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              View all
            </button>
          }
        >
          <div className="overflow-x-auto -mx-4 px-4">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-[11px] text-slate-400">
                  <th className="py-1.5 font-medium">Task</th>
                  <th className="py-1.5 font-medium">Type</th>
                  <th className="py-1.5 font-medium">Priority</th>
                  <th className="py-1.5 font-medium">Assignee</th>
                  <th className="py-1.5 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {warehouseTasks.map((t) => (
                  <tr key={t.warehouseTaskId} className="h-9">
                    <td className="font-mono text-slate-900 dark:text-slate-100 pr-2">{t.taskNumber}</td>
                    <td className="text-slate-600 dark:text-slate-300 pr-2">{t.taskType}</td>
                    <td className="pr-2"><TaskPriorityIndicator priority={t.priority} /></td>
                    <td className="text-slate-500 dark:text-slate-400 pr-2">{t.assignedTo}</td>
                    <td className="text-right"><StatusBadge status={t.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ChartPanel>

        <ChartPanel
          title="SLA & Exception Alerts"
          subtitle="Client contract adherence and active exceptions"
          className="xl:col-span-4"
          actions={
            <button
              type="button"
              onClick={() => navigate('/sla/dashboard')}
              className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              SLA Board
            </button>
          }
        >
          <div className="space-y-3">
            <div className="p-2.5 rounded-md bg-red-50/80 dark:bg-red-950/30 border border-red-200/80 dark:border-red-900/60 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
              <div className="text-xs">
                <div className="font-semibold text-red-800 dark:text-red-300">
                  Outbound Sorter Jam (CNV-02)
                </div>
                <p className="text-red-700/80 dark:text-red-400/90 mt-0.5">
                  Photo-eye sensor obstructed at Loop B. Impacting 2 shipments at Dock D-05.
                </p>
              </div>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {SLA_CONFIGS.slice(0, 4).map((s) => (
                <div key={s.slaId} className="flex items-center justify-between py-2 text-xs">
                  <div className="min-w-0 pr-2">
                    <div className="font-medium text-slate-800 dark:text-slate-200 truncate">
                      {s.metricName}
                    </div>
                    <div className="text-[11px] font-mono text-slate-400">
                      Target {s.targetValue} · Actual {s.currentValue}
                    </div>
                  </div>
                  <StatusBadge status={s.status} />
                </div>
              ))}
            </div>
          </div>
        </ChartPanel>

        <ChartPanel
          title="Recent Activity"
          subtitle="Warehouse event & audit log"
          className="xl:col-span-3"
        >
          <div className="space-y-3">
            {AUDIT_LOGS.map((a) => (
              <div key={a.auditId} className="flex items-start gap-2.5 text-xs">
                <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="text-slate-800 dark:text-slate-200 leading-snug">
                    <span className="font-medium">{a.user}</span> {a.action}
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                    {a.entityRef} · {a.timestamp.split(' ')[1]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ChartPanel>
      </div>

      {/* Rack Inspector Drawer triggered from 3D Isometric Warehouse */}
      <DetailDrawer
        open={Boolean(selectedRack)}
        onClose={() => setSelectedRack(null)}
        title={selectedRack ? `Rack Bay ${selectedRack.id}` : ''}
        subtitle={selectedRack?.zoneLabel}
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelectedRack(null)}>
              Close
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setSelectedRack(null);
                navigate('/warehouses/1/layout');
              }}
            >
              Inspect Bins in Builder
            </Button>
          </>
        }
      >
        {selectedRack && (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-slate-500">Occupancy</div>
                <div className="text-lg font-mono font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                  {selectedRack.occupancy}%
                </div>
              </div>
              <div className="p-3 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-slate-500">Bins Utilized</div>
                <div className="text-lg font-mono font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                  {selectedRack.occupiedBins}/{selectedRack.bins}
                </div>
              </div>
            </div>
            <dl className="divide-y divide-slate-100 dark:divide-slate-800">
              <div className="py-2.5 flex justify-between">
                <dt className="text-slate-500">Client Owner</dt>
                <dd className="font-medium text-slate-900 dark:text-slate-100">{selectedRack.client}</dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-slate-500">Storage Class</dt>
                <dd className="font-medium text-slate-900 dark:text-slate-100">{selectedRack.storageType}</dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-slate-500">Primary SKU</dt>
                <dd className="font-mono text-slate-900 dark:text-slate-100">{selectedRack.skuSample}</dd>
              </div>
            </dl>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}
