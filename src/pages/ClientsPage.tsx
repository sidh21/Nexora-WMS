import { useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Plus, ArrowLeft } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/src/store';
import { addClient, assignWarehouseToClient } from '@/src/store/wmsSlice';
import {
  PageHeader,
  Button,
  StatusBadge,
  KPIWidget,
  Tabs,
  FormField,
  inputCls,
} from '@/src/components/ui/primitives';
import { DataTable, type ColumnDef } from '@/src/components/ui/DataTable';
import { ModalDialog } from '@/src/components/ui/Overlay';
import { CLIENT_CONTRACTS } from '@/src/data/mockData';
import type { Client } from '@/src/types/wms';
import { formatCompactCurrency, formatNumber, formatCurrency } from '@/src/lib/utils';
import { toast } from 'sonner';

export default function ClientsPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { clients, warehouses, products, salesOrders } = useAppSelector((s) => s.wms);

  const [createOpen, setCreateOpen] = useState(location.pathname === '/clients/new');
  const [activeTab, setActiveTab] = useState<'overview' | 'contracts' | 'inventory' | 'orders'>(
    location.pathname.endsWith('/contracts') ? 'contracts' : 'overview'
  );
  const [form, setForm] = useState({
    clientName: '',
    clientCode: '',
    industry: 'Industrial Manufacturing',
    gstNumber: '',
    contactPerson: '',
    email: '',
    phone: '',
    billingAddress: '',
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.clientName.trim()) return;
    const nextId = clients.length + 1;
    const newClient: Client = {
      clientId: nextId,
      organizationId: 1,
      clientCode: form.clientCode || `CLI-${form.clientName.slice(0, 3).toUpperCase()}`,
      clientName: form.clientName,
      industry: form.industry,
      gstNumber: form.gstNumber || '27AABCN0000A1Z1',
      panNumber: 'AABCN0000A',
      contactPerson: form.contactPerson || 'Operations Contact',
      email: form.email || 'ops@client.in',
      phone: form.phone || '+91 20 6700 1100',
      billingAddress: form.billingAddress || 'Pune, Maharashtra',
      status: 'Onboarding',
      assignedWarehouseIds: [1],
      totalSkus: 0,
      inventoryUnits: 0,
      inventoryValue: 0,
      openOrders: 0,
      slaCompliance: 100,
      accentColor: '#6366F1',
    };
    dispatch(addClient(newClient));
    toast.success(`Client "${newClient.clientName}" onboarded`, {
      description: `Assigned to WH-PNQ-01 with code ${newClient.clientCode}.`,
    });
    setCreateOpen(false);
    setForm({
      clientName: '',
      clientCode: '',
      industry: 'Industrial Manufacturing',
      gstNumber: '',
      contactPerson: '',
      email: '',
      phone: '',
      billingAddress: '',
    });
    if (location.pathname === '/clients/new') navigate(`/clients/${nextId}`);
  };

  // Client Detail View
  if (id) {
    const client = clients.find((c) => c.clientId === Number(id)) ?? clients[0];
    const clientContracts = CLIENT_CONTRACTS.filter((ct) => ct.clientId === client.clientId);
    const clientProducts = products.filter((p) => p.clientId === client.clientId);
    const clientOrders = salesOrders.filter((o) => o.clientId === client.clientId);

    return (
      <div className="space-y-5">
        <PageHeader
          title={client.clientName}
          meta={`${client.clientCode} · GST ${client.gstNumber}`}
          subtitle={client.industry}
          actions={
            <>
              <Button variant="secondary" size="sm" onClick={() => navigate('/clients')}>
                <ArrowLeft className="w-3.5 h-3.5" />
                All Clients
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  const unassigned = warehouses.find(
                    (w) => !client.assignedWarehouseIds.includes(w.warehouseId)
                  );
                  if (unassigned) {
                    dispatch(
                      assignWarehouseToClient({
                        clientId: client.clientId,
                        warehouseId: unassigned.warehouseId,
                      })
                    );
                    toast.success(`Assigned ${unassigned.warehouseName}`);
                  } else {
                    toast.info('Client is already assigned to all active warehouses.');
                  }
                }}
              >
                Assign Warehouse
              </Button>
            </>
          }
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <KPIWidget label="Active SKUs" value={formatNumber(client.totalSkus)} />
          <KPIWidget label="Inventory Units" value={formatNumber(client.inventoryUnits)} />
          <KPIWidget
            label="Inventory Value"
            value={formatCompactCurrency(client.inventoryValue, 'INR')}
          />
          <KPIWidget
            label="SLA Compliance"
            value={`${client.slaCompliance}%`}
            deltaType="positive"
          />
        </div>

        <Tabs
          active={activeTab}
          onChange={setActiveTab}
          tabs={[
            { id: 'overview', label: 'Overview' },
            { id: 'contracts', label: 'Contracts & Billing', count: clientContracts.length },
            { id: 'inventory', label: 'Inventory Summary', count: clientProducts.length },
            { id: 'orders', label: 'Open Orders', count: clientOrders.length },
          ]}
        />

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="surface-card p-5 space-y-3 text-[13px]">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Contact & Billing Entity
              </h3>
              <dl className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                <div className="py-2 flex justify-between"><dt className="text-slate-500">Status</dt><dd><StatusBadge status={client.status} /></dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">Contact Person</dt><dd className="font-medium">{client.contactPerson}</dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">Email</dt><dd className="font-mono">{client.email}</dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">Phone</dt><dd className="font-mono">{client.phone}</dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">GSTIN</dt><dd className="font-mono">{client.gstNumber}</dd></div>
                <div className="py-2 flex justify-between gap-4"><dt className="text-slate-500 shrink-0">Billing Address</dt><dd className="text-right">{client.billingAddress}</dd></div>
              </dl>
            </div>

            <div className="surface-card p-5 space-y-3">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Assigned Warehouses
              </h3>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {warehouses
                  .filter((w) => client.assignedWarehouseIds.includes(w.warehouseId))
                  .map((w) => (
                    <div key={w.warehouseId} className="py-2.5 flex items-center justify-between text-xs">
                      <div>
                        <div className="font-medium text-slate-900 dark:text-slate-100">
                          {w.warehouseName}
                        </div>
                        <div className="font-mono text-slate-400">
                          {w.warehouseCode} · {w.city}, {w.state}
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => navigate(`/warehouses/${w.warehouseId}/layout`)}
                      >
                        Layout
                      </Button>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'contracts' && (
          <DataTable
            data={clientContracts}
            keyField="contractId"
            columns={[
              { key: 'contractNumber', label: 'Contract #', mono: true },
              { key: 'billingCycle', label: 'Billing Cycle' },
              { key: 'storageRatePerPalletDay', label: 'Storage / Pallet Day', align: 'right', mono: true, render: (r) => formatCurrency(r.storageRatePerPalletDay) },
              { key: 'handlingRateInbound', label: 'Inbound / Plt', align: 'right', mono: true, render: (r) => formatCurrency(r.handlingRateInbound) },
              { key: 'handlingRateOutbound', label: 'Outbound / Plt', align: 'right', mono: true, render: (r) => formatCurrency(r.handlingRateOutbound) },
              { key: 'slaTargetAccuracy', label: 'SLA Accuracy', align: 'right', mono: true, render: (r) => `${r.slaTargetAccuracy}%` },
              { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            ]}
          />
        )}

        {activeTab === 'inventory' && (
          <DataTable
            data={clientProducts}
            keyField="productId"
            onRowClick={(p) => navigate(`/products/${p.productId}`)}
            columns={[
              { key: 'sku', label: 'SKU', mono: true },
              { key: 'name', label: 'Product' },
              { key: 'category', label: 'Category' },
              { key: 'onHandQty', label: 'On Hand', align: 'right', mono: true, render: (r) => formatNumber(r.onHandQty) },
              { key: 'availableQty', label: 'Available', align: 'right', mono: true, render: (r) => formatNumber(r.availableQty) },
              { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            ]}
          />
        )}

        {activeTab === 'orders' && (
          <DataTable
            data={clientOrders}
            keyField="salesOrderId"
            onRowClick={(o) => navigate(`/outbound/orders/${o.salesOrderId}`)}
            columns={[
              { key: 'orderNumber', label: 'Order #', mono: true },
              { key: 'customerName', label: 'Customer' },
              { key: 'destinationCity', label: 'Destination' },
              { key: 'orderedQty', label: 'Qty', align: 'right', mono: true, render: (r) => formatNumber(r.orderedQty) },
              { key: 'orderValue', label: 'Value', align: 'right', mono: true, render: (r) => formatCurrency(r.orderValue) },
              { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            ]}
          />
        )}
      </div>
    );
  }

  const columns: ColumnDef<Client>[] = [
    {
      key: 'clientCode',
      label: 'Code',
      mono: true,
    },
    {
      key: 'clientName',
      label: 'Client Name',
      render: (r) => (
        <div>
          <div className="font-medium text-slate-900 dark:text-slate-100">{r.clientName}</div>
          <div className="text-[11px] text-slate-400">{r.industry}</div>
        </div>
      ),
    },
    { key: 'gstNumber', label: 'GSTIN', mono: true },
    {
      key: 'assignedWarehouseIds',
      label: 'Facilities',
      align: 'center',
      mono: true,
      render: (r) => r.assignedWarehouseIds.length,
    },
    {
      key: 'inventoryUnits',
      label: 'Inventory Units',
      align: 'right',
      mono: true,
      render: (r) => formatNumber(r.inventoryUnits),
    },
    {
      key: 'inventoryValue',
      label: 'Stock Value',
      align: 'right',
      mono: true,
      render: (r) => formatCompactCurrency(r.inventoryValue, 'INR'),
    },
    {
      key: 'slaCompliance',
      label: 'SLA',
      align: 'right',
      mono: true,
      render: (r) => `${r.slaCompliance}%`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (r) => <StatusBadge status={r.status} />,
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Client Management"
        subtitle="Multi-client 3PL tenants sharing physical warehouse space with isolated logical ownership."
        actions={
          <Button variant="primary" size="sm" onClick={() => setCreateOpen(true)}>
            <Plus className="w-3.5 h-3.5" />
            Onboard Client
          </Button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KPIWidget label="Total Clients" value={String(clients.length)} />
        <KPIWidget label="Active Contracts" value={String(CLIENT_CONTRACTS.filter((c) => c.status === 'Active').length)} />
        <KPIWidget label="Total Open Orders" value={String(clients.reduce((s, c) => s + c.openOrders, 0))} />
        <KPIWidget label="Avg SLA Adherence" value="98.2%" deltaType="positive" />
      </div>

      <DataTable
        data={clients}
        columns={columns}
        keyField="clientId"
        exportName="nexora-clients"
        filterOptions={{ label: 'Status', key: 'status', values: ['Active', 'Onboarding', 'Suspended'] }}
        onRowClick={(r) => navigate(`/clients/${r.clientId}`)}
      />

      <ModalDialog
        open={createOpen}
        onClose={() => {
          setCreateOpen(false);
          if (location.pathname === '/clients/new') navigate('/clients');
        }}
        title="Onboard 3PL Client"
        subtitle="Creates a logical tenant record linked to the active organization."
        footer={
          <>
            <Button variant="secondary" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" form="create-client-form">
              Create Client
            </Button>
          </>
        }
      >
        <form id="create-client-form" onSubmit={handleCreate} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <FormField label="Client Name" required>
            <input
              required
              className={inputCls}
              placeholder="e.g. Horizon Robotics"
              value={form.clientName}
              onChange={(e) => setForm({ ...form, clientName: e.target.value })}
            />
          </FormField>
          <FormField label="Client Code">
            <input
              className={inputCls}
              placeholder="CLI-HRZ"
              value={form.clientCode}
              onChange={(e) => setForm({ ...form, clientCode: e.target.value })}
            />
          </FormField>
          <FormField label="Industry">
            <input
              className={inputCls}
              value={form.industry}
              onChange={(e) => setForm({ ...form, industry: e.target.value })}
            />
          </FormField>
          <FormField label="GST Number">
            <input
              className={inputCls}
              placeholder="27AABCH1234K1Z2"
              value={form.gstNumber}
              onChange={(e) => setForm({ ...form, gstNumber: e.target.value })}
            />
          </FormField>
          <FormField label="Contact Person">
            <input
              className={inputCls}
              value={form.contactPerson}
              onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
            />
          </FormField>
          <FormField label="Email">
            <input
              type="email"
              className={inputCls}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </FormField>
          <div className="sm:col-span-2">
            <FormField label="Billing Address">
              <input
                className={inputCls}
                value={form.billingAddress}
                onChange={(e) => setForm({ ...form, billingAddress: e.target.value })}
              />
            </FormField>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
}
