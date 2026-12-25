import { useState, useMemo } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Plus, ArrowLeft, Layers, Box } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/src/store';
import { addWarehouse } from '@/src/store/wmsSlice';
import {
  PageHeader,
  Button,
  KPIWidget,
  StatusBadge,
  FormField,
  inputCls,
} from '@/src/components/ui/primitives';
import { DataTable } from '@/src/components/ui/DataTable';
import { DetailDrawer, ModalDialog } from '@/src/components/ui/Overlay';
import { WarehouseIsometric3D } from '@/src/components/visuals/WarehouseIsometric3D';
import { WAREHOUSE_ZONES, WAREHOUSE_BINS, DOCK_DOORS } from '@/src/data/mockData';
import type { Warehouse, WarehouseBin } from '@/src/types/wms';
import { cn, formatNumber } from '@/src/lib/utils';
import { toast } from 'sonner';

export default function WarehousesPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const theme = useAppSelector((s) => s.app.theme);
  const warehouses = useAppSelector((s) => s.wms.warehouses);
  const clients = useAppSelector((s) => s.wms.clients);

  const isLayoutRoute = location.pathname.endsWith('/layout');
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');
  const [selectedZoneId, setSelectedZoneId] = useState<number>(1);
  const [selectedBin, setSelectedBin] = useState<WarehouseBin | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [form, setForm] = useState({ name: '', code: '', city: '', state: '', capacity: '12000' });

  const zoneBins = useMemo(
    () => WAREHOUSE_BINS.filter((b) => b.zoneId === selectedZoneId),
    [selectedZoneId]
  );

  const groupedByAisle = useMemo(() => {
    const map = new Map<number, WarehouseBin[]>();
    zoneBins.forEach((b) => {
      const list = map.get(b.aisleId) ?? [];
      list.push(b);
      map.set(b.aisleId, list);
    });
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
  }, [zoneBins]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const newWh: Warehouse = {
      warehouseId: warehouses.length + 1,
      organizationId: 1,
      warehouseCode: form.code || `WH-${form.city.slice(0, 3).toUpperCase()}-0${warehouses.length + 1}`,
      warehouseName: form.name,
      city: form.city || 'Hyderabad',
      state: form.state || 'Telangana',
      address: `${form.city}, ${form.state}`,
      totalAreaSqFt: 160000,
      palletCapacity: Number(form.capacity) || 12000,
      utilizedPallets: 0,
      dockCount: 10,
      activeZones: 4,
      activeClients: 0,
      equipmentCount: 12,
      isActive: true,
      managerName: 'TBD',
    };
    dispatch(addWarehouse(newWh));
    toast.success(`Warehouse ${newWh.warehouseCode} created`);
    setCreateOpen(false);
  };

  // Interactive 2D/3D Warehouse Layout Builder
  if (isLayoutRoute) {
    const wh = warehouses.find((w) => w.warehouseId === Number(id)) ?? warehouses[0];
    const activeZone = WAREHOUSE_ZONES.find((z) => z.zoneId === selectedZoneId) ?? WAREHOUSE_ZONES[0];

    const binColor = (b: WarehouseBin) => {
      if (b.status === 'Occupied') return 'bg-indigo-500/85 text-white border-indigo-600/40';
      if (b.status === 'Partial') return 'bg-teal-500/80 text-white border-teal-600/40';
      if (b.status === 'Reserved') return 'bg-sky-500/75 text-white border-sky-600/40';
      if (b.status === 'Quarantine') return 'bg-amber-500/85 text-white border-amber-600/40';
      if (b.status === 'Blocked') return 'bg-red-500/85 text-white border-red-600/40';
      return 'bg-slate-100 dark:bg-slate-800/80 text-slate-400 border-slate-200 dark:border-slate-700';
    };

    return (
      <div className="space-y-5">
        <PageHeader
          title={`Layout Builder · ${wh.warehouseName}`}
          meta="Warehouse → Zone → Aisle → Rack → Shelf → Bin"
          subtitle="Interactive physical topology manager with live occupancy and bin capacity inspection."
          actions={
            <>
              <Button size="sm" variant="secondary" onClick={() => navigate('/warehouses')}>
                <ArrowLeft className="w-3.5 h-3.5" />
                Facilities
              </Button>
              <div className="flex items-center gap-0.5 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-md">
                <button
                  type="button"
                  onClick={() => setViewMode('2d')}
                  className={cn(
                    'inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-[4px] cursor-pointer',
                    viewMode === '2d'
                      ? 'bg-white dark:bg-[#111827] text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-500'
                  )}
                >
                  <Layers className="w-3.5 h-3.5" /> 2D Rack Map
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('3d')}
                  className={cn(
                    'inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-[4px] cursor-pointer',
                    viewMode === '3d'
                      ? 'bg-white dark:bg-[#111827] text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-500'
                  )}
                >
                  <Box className="w-3.5 h-3.5" /> 3D Isometric
                </button>
              </div>
            </>
          }
        />

        {viewMode === '3d' ? (
          <div className="surface-card overflow-hidden">
            <WarehouseIsometric3D
              darkMode={theme === 'dark'}
              warehouseCode={wh.warehouseCode}
              onSelectRack={(r) => toast.info(`Selected rack ${r.id}`, { description: `${r.occupancy}% utilized · ${r.client}` })}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
            {/* Zone selector panel */}
            <div className="xl:col-span-3 surface-card p-3 space-y-2 h-fit">
              <div className="px-2 py-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                Warehouse Zones
              </div>
              {WAREHOUSE_ZONES.filter((z) => z.warehouseId === 1 && z.zoneId !== 4).map((z) => {
                const active = z.zoneId === selectedZoneId;
                const pct = Math.round((z.occupiedBins / z.totalBins) * 100);
                return (
                  <button
                    key={z.zoneId}
                    type="button"
                    onClick={() => setSelectedZoneId(z.zoneId)}
                    className={cn(
                      'w-full text-left p-2.5 rounded-md border transition-colors cursor-pointer',
                      active
                        ? 'bg-indigo-50/70 dark:bg-indigo-950/35 border-indigo-400 dark:border-indigo-500'
                        : 'bg-white dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    )}
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-900 dark:text-slate-100">
                      <span className="font-mono">{z.zoneCode}</span>
                      <span className="font-mono tabular-nums text-indigo-600 dark:text-indigo-400">{pct}%</span>
                    </div>
                    <div className="text-[11.5px] text-slate-600 dark:text-slate-400 mt-0.5 truncate">
                      {z.storageType}
                    </div>
                    <div className="text-[10.5px] text-slate-400 mt-1 font-mono">
                      {z.aisles} aisles · {z.temperatureRange}
                    </div>
                  </button>
                );
              })}

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 px-2 space-y-1.5 text-[11px] text-slate-500">
                <div className="font-semibold text-slate-700 dark:text-slate-300">Bin Legend</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-[2px] bg-indigo-500" />Occupied</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-[2px] bg-teal-500" />Partial</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-[2px] bg-sky-500" />Reserved</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-[2px] bg-amber-500" />Quarantine</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-[2px] bg-red-500" />Blocked</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-[2px] bg-slate-200 dark:bg-slate-700" />Empty</div>
              </div>
            </div>

            {/* Interactive Aisle -> Rack -> Shelf -> Bin Matrix */}
            <div className="xl:col-span-9 surface-card p-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {activeZone.zoneName}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Click any shelf bin cell to inspect weight, volume, SKU, and client ownership.
                  </p>
                </div>
                <span className="text-xs font-mono text-slate-500">
                  {zoneBins.length} mapped bins in view
                </span>
              </div>

              <div className="space-y-4">
                {groupedByAisle.map(([aisleNum, bins]) => {
                  const racks = Array.from(new Set(bins.map((b) => b.rackId))).sort((a, b) => a - b);
                  return (
                    <div key={aisleNum} className="space-y-2">
                      <div className="text-xs font-mono font-semibold text-slate-600 dark:text-slate-300">
                        Aisle {String(aisleNum).padStart(2, '0')}
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                        {racks.map((rackId) => {
                          const rackBins = bins
                            .filter((b) => b.rackId === rackId)
                            .sort((a, b) => b.shelfId - a.shelfId);
                          return (
                            <div
                              key={rackId}
                              className="p-2 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40"
                            >
                              <div className="text-[10.5px] font-mono text-slate-500 mb-1.5 flex justify-between">
                                <span>R{String(rackId).padStart(2, '0')}</span>
                                <span>{rackBins.length} lvls</span>
                              </div>
                              <div className="space-y-1">
                                {rackBins.map((b) => (
                                  <button
                                    key={b.binId}
                                    type="button"
                                    onClick={() => setSelectedBin(b)}
                                    title={`${b.binCode} · ${b.occupancyPct}% (${b.status})`}
                                    className={cn(
                                      'w-full h-6 px-1.5 rounded-[3px] border text-[10px] font-mono flex items-center justify-between transition-transform hover:scale-[1.03] cursor-pointer',
                                      binColor(b)
                                    )}
                                  >
                                    <span>S{b.shelfId}</span>
                                    <span>{b.occupancyPct}%</span>
                                  </button>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        <DetailDrawer
          open={Boolean(selectedBin)}
          onClose={() => setSelectedBin(null)}
          title={selectedBin?.binCode ?? ''}
          subtitle={selectedBin?.storageType}
          footer={
            <>
              <Button variant="secondary" onClick={() => setSelectedBin(null)}>
                Close
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  toast.success(`Bin ${selectedBin?.binCode} queued for cycle count`);
                  setSelectedBin(null);
                }}
              >
                Schedule Count
              </Button>
            </>
          }
        >
          {selectedBin && (
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between p-3 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <span className="text-slate-500">Status</span>
                <StatusBadge status={selectedBin.status} />
              </div>
              <dl className="divide-y divide-slate-100 dark:divide-slate-800">
                <div className="py-2 flex justify-between"><dt className="text-slate-500">Client Owner</dt><dd className="font-medium">{clients.find((c) => c.clientId === selectedBin.clientId)?.clientName ?? 'Unassigned'}</dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">SKU Stored</dt><dd className="font-mono">{selectedBin.sku ?? 'Empty'}</dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">Units on Hand</dt><dd className="font-mono tabular-nums">{formatNumber(selectedBin.quantity ?? 0)}</dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">Weight Load</dt><dd className="font-mono tabular-nums">{selectedBin.currentWeight} / {selectedBin.maxWeight} kg</dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">Volume Load</dt><dd className="font-mono tabular-nums">{selectedBin.currentVolume} / {selectedBin.maxVolume} m³</dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">Occupancy</dt><dd className="font-mono tabular-nums font-semibold">{selectedBin.occupancyPct}%</dd></div>
              </dl>
            </div>
          )}
        </DetailDrawer>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Warehouse Management"
        subtitle="Physical distribution centers, pallet capacities, zones, and dock door operations."
        actions={
          <Button variant="primary" size="sm" onClick={() => setCreateOpen(true)}>
            <Plus className="w-3.5 h-3.5" />
            Add Warehouse
          </Button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KPIWidget label="Active Facilities" value={String(warehouses.length)} />
        <KPIWidget
          label="Total Floor Area"
          value={`${formatNumber(warehouses.reduce((s, w) => s + w.totalAreaSqFt, 0))} sq.ft`}
        />
        <KPIWidget
          label="Pallet Capacity"
          value={formatNumber(warehouses.reduce((s, w) => s + w.palletCapacity, 0))}
        />
        <KPIWidget
          label="Dock Doors"
          value={String(warehouses.reduce((s, w) => s + w.dockCount, 0))}
        />
      </div>

      <DataTable
        data={warehouses}
        keyField="warehouseId"
        exportName="nexora-warehouses"
        onRowClick={(w) => navigate(`/warehouses/${w.warehouseId}/layout`)}
        columns={[
          { key: 'warehouseCode', label: 'Code', mono: true },
          {
            key: 'warehouseName',
            label: 'Facility',
            render: (r) => (
              <div>
                <div className="font-medium text-slate-900 dark:text-slate-100">{r.warehouseName}</div>
                <div className="text-[11px] text-slate-400">{r.city}, {r.state}</div>
              </div>
            ),
          },
          { key: 'palletCapacity', label: 'Capacity (Plt)', align: 'right', mono: true, render: (r) => formatNumber(r.palletCapacity) },
          {
            key: 'utilizedPallets',
            label: 'Utilization',
            align: 'right',
            mono: true,
            render: (r) => `${((r.utilizedPallets / r.palletCapacity) * 100).toFixed(1)}%`,
          },
          { key: 'activeZones', label: 'Zones', align: 'center', mono: true },
          { key: 'dockCount', label: 'Docks', align: 'center', mono: true },
          { key: 'managerName', label: 'Facility Lead' },
          {
            key: 'isActive',
            label: 'Status',
            render: (r) => <StatusBadge status={r.isActive ? 'Active' : 'Maintenance'} />,
          },
          {
            key: 'actions',
            label: '',
            sortable: false,
            align: 'right',
            render: (r) => (
              <Button
                size="sm"
                variant="outline"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/warehouses/${r.warehouseId}/layout`);
                }}
              >
                Open Layout
              </Button>
            ),
          },
        ]}
      />

      <div className="surface-card p-4">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
          Dock Door Snapshot · WH-PNQ-01
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          {DOCK_DOORS.filter((d) => d.warehouseId === 1).map((d) => (
            <div
              key={d.dockId}
              className="p-2.5 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 text-xs"
            >
              <div className="flex items-center justify-between font-mono font-semibold text-slate-900 dark:text-slate-100">
                <span>{d.dockCode}</span>
                <span className="text-[10px] font-sans text-slate-400">{d.direction}</span>
              </div>
              <div className="mt-1.5">
                <StatusBadge status={d.status} />
              </div>
              <div className="text-[10.5px] font-mono text-slate-400 mt-1 truncate">
                {d.currentVehicle ?? 'Ready'}
              </div>
            </div>
          ))}
        </div>
      </div>

      <ModalDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Register Warehouse Facility"
        footer={
          <>
            <Button variant="secondary" onClick={() => setCreateOpen(false)}>Cancel</Button>
            <Button variant="primary" type="submit" form="add-wh-form">Create Facility</Button>
          </>
        }
      >
        <form id="add-wh-form" onSubmit={handleAdd} className="grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <FormField label="Warehouse Name" required>
              <input required className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Hyderabad Logistics Park" />
            </FormField>
          </div>
          <FormField label="Warehouse Code">
            <input className={inputCls} value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="WH-HYD-04" />
          </FormField>
          <FormField label="Pallet Capacity">
            <input type="number" className={inputCls} value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} />
          </FormField>
          <FormField label="City" required>
            <input required className={inputCls} value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
          </FormField>
          <FormField label="State" required>
            <input required className={inputCls} value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
          </FormField>
        </form>
      </ModalDialog>
    </div>
  );
}
