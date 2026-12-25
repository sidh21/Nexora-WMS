import { useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Plus, ArrowLeft } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/src/store';
import { addProduct } from '@/src/store/wmsSlice';
import {
  PageHeader,
  Button,
  StatusBadge,
  Tabs,
  FormField,
  inputCls,
} from '@/src/components/ui/primitives';
import { DataTable } from '@/src/components/ui/DataTable';
import { ModalDialog } from '@/src/components/ui/Overlay';
import {
  PRODUCT_CATEGORIES,
  UOMS,
  PRODUCT_BATCHES,
  PRODUCT_SERIALS,
  STOCK_LEDGER,
} from '@/src/data/mockData';
import type { Product, StorageType } from '@/src/types/wms';
import { formatCurrency, formatNumber, formatDateTime } from '@/src/lib/utils';
import { toast } from 'sonner';

export default function ProductsPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { products, clients, inventoryBalances } = useAppSelector((s) => s.wms);

  const [createOpen, setCreateOpen] = useState(location.pathname === '/products/new');
  const [tab, setTab] = useState<'overview' | 'inventory' | 'batches' | 'serials' | 'rules' | 'history'>('overview');
  const [form, setForm] = useState({
    sku: '',
    name: '',
    clientId: '1',
    category: 'Electronic Components',
    uom: 'EA',
    unitPrice: '1500',
    storageType: 'High-Velocity Pick' as StorageType,
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.sku || !form.name) return;
    const p: Product = {
      productId: products.length + 1,
      organizationId: 1,
      clientId: Number(form.clientId),
      sku: form.sku.toUpperCase(),
      barcode: `89012345${String(10000 + products.length).slice(0, 5)}`,
      name: form.name,
      category: form.category,
      uom: form.uom,
      unitPrice: Number(form.unitPrice) || 1000,
      weightKg: 0.5,
      lengthCm: 12,
      widthCm: 10,
      heightCm: 8,
      storageType: form.storageType,
      batchTracked: true,
      serialTracked: false,
      expiryTracked: false,
      minStock: 100,
      maxStock: 2000,
      onHandQty: 0,
      availableQty: 0,
      reservedQty: 0,
      status: 'Active',
    };
    dispatch(addProduct(p));
    toast.success(`SKU ${p.sku} added to Product Master`);
    setCreateOpen(false);
    if (location.pathname === '/products/new') navigate('/products');
  };

  if (location.pathname === '/product-categories') {
    return (
      <div className="space-y-5">
        <PageHeader title="Product Categories" subtitle="Logical classification and storage class assignment." />
        <DataTable
          data={PRODUCT_CATEGORIES}
          keyField="categoryId"
          columns={[
            { key: 'code', label: 'Code', mono: true },
            { key: 'name', label: 'Category Name' },
            { key: 'storageClass', label: 'Default Storage Class' },
            { key: 'productCount', label: 'SKUs', align: 'right', mono: true },
            { key: 'hazmatFlag', label: 'Hazmat', render: (r) => (r.hazmatFlag ? 'Yes' : 'No') },
          ]}
        />
      </div>
    );
  }

  if (location.pathname === '/uom') {
    return (
      <div className="space-y-5">
        <PageHeader title="Units of Measure" subtitle="Packaging hierarchies and base conversion factors." />
        <DataTable
          data={UOMS}
          keyField="uomId"
          columns={[
            { key: 'code', label: 'UOM Code', mono: true },
            { key: 'name', label: 'Description' },
            { key: 'baseConversion', label: 'Base Conversion', align: 'right', mono: true },
            { key: 'dimensionLabel', label: 'Dimensions', mono: true },
            { key: 'isActive', label: 'Status', render: (r) => <StatusBadge status={r.isActive ? 'Active' : 'Suspended'} /> },
          ]}
        />
      </div>
    );
  }

  if (id) {
    const prod = products.find((p) => p.productId === Number(id)) ?? products[0];
    const client = clients.find((c) => c.clientId === prod.clientId);
    const inv = inventoryBalances.filter((b) => b.sku === prod.sku);
    const batches = PRODUCT_BATCHES.filter((b) => b.sku === prod.sku);
    const serials = PRODUCT_SERIALS.filter((s) => s.sku === prod.sku);
    const history = STOCK_LEDGER.filter((h) => h.sku === prod.sku);

    return (
      <div className="space-y-5">
        <PageHeader
          title={prod.name}
          meta={`${prod.sku} · Barcode ${prod.barcode}`}
          subtitle={`${client?.clientName ?? 'Client'} · ${prod.category}`}
          actions={
            <Button size="sm" variant="secondary" onClick={() => navigate('/products')}>
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Master
            </Button>
          }
        />

        <Tabs
          active={tab}
          onChange={setTab}
          tabs={[
            { id: 'overview', label: 'Overview' },
            { id: 'inventory', label: 'Inventory', count: inv.length },
            { id: 'batches', label: 'Batches', count: batches.length },
            { id: 'serials', label: 'Serials', count: serials.length },
            { id: 'rules', label: 'Storage Rules' },
            { id: 'history', label: 'History', count: history.length },
          ]}
        />

        {tab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="surface-card p-5 text-xs space-y-2">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">Specifications & Dimensions</h3>
              <dl className="divide-y divide-slate-100 dark:divide-slate-800">
                <div className="py-2 flex justify-between"><dt className="text-slate-500">SKU</dt><dd className="font-mono">{prod.sku}</dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">EAN-13 Barcode</dt><dd className="font-mono">{prod.barcode}</dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">Unit Price</dt><dd className="font-mono">{formatCurrency(prod.unitPrice)}</dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">Weight</dt><dd className="font-mono">{prod.weightKg} kg</dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">Dimensions (L×W×H)</dt><dd className="font-mono">{prod.lengthCm} × {prod.widthCm} × {prod.heightCm} cm</dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">UOM</dt><dd className="font-mono">{prod.uom}</dd></div>
              </dl>
            </div>
            <div className="surface-card p-5 text-xs space-y-2">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">Tracking & Stock Policy</h3>
              <dl className="divide-y divide-slate-100 dark:divide-slate-800">
                <div className="py-2 flex justify-between"><dt className="text-slate-500">Storage Class</dt><dd className="font-medium">{prod.storageType}</dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">Batch Tracking</dt><dd>{prod.batchTracked ? 'Enabled' : 'Disabled'}</dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">Serial Tracking</dt><dd>{prod.serialTracked ? 'Enabled' : 'Disabled'}</dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">Expiry Control</dt><dd>{prod.expiryTracked ? `FEFO (${prod.shelfLifeDays}d)` : 'N/A'}</dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">Min / Max Par</dt><dd className="font-mono">{formatNumber(prod.minStock)} / {formatNumber(prod.maxStock)}</dd></div>
                <div className="py-2 flex justify-between"><dt className="text-slate-500">On Hand / Available</dt><dd className="font-mono">{formatNumber(prod.onHandQty)} / {formatNumber(prod.availableQty)}</dd></div>
              </dl>
            </div>
          </div>
        )}

        {tab === 'inventory' && (
          <DataTable
            data={inv}
            keyField="inventoryBalanceId"
            columns={[
              { key: 'binCode', label: 'Bin', mono: true },
              { key: 'batchNumber', label: 'Batch', mono: true },
              { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
              { key: 'onHandQty', label: 'On Hand', align: 'right', mono: true },
              { key: 'reservedQty', label: 'Reserved', align: 'right', mono: true },
              { key: 'availableQty', label: 'Available', align: 'right', mono: true },
            ]}
          />
        )}

        {tab === 'batches' && (
          <DataTable
            data={batches}
            keyField="batchId"
            columns={[
              { key: 'batchNumber', label: 'Batch #', mono: true },
              { key: 'manufacturingDate', label: 'Mfg Date', mono: true },
              { key: 'expiryDate', label: 'Expiry', mono: true },
              { key: 'binCode', label: 'Bin', mono: true },
              { key: 'qty', label: 'Qty', align: 'right', mono: true },
              { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            ]}
          />
        )}

        {tab === 'serials' && (
          <DataTable
            data={serials}
            keyField="serialId"
            columns={[
              { key: 'serialNumber', label: 'Serial #', mono: true },
              { key: 'batchNumber', label: 'Batch', mono: true },
              { key: 'binCode', label: 'Bin', mono: true },
              { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
              { key: 'lastMovement', label: 'Last Move', mono: true, render: (r) => formatDateTime(r.lastMovement) },
            ]}
          />
        )}

        {tab === 'rules' && (
          <div className="surface-card p-5 text-xs space-y-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Putaway & Environmental Rules</h3>
            <p className="text-slate-500">Assigned storage class: <span className="font-medium text-slate-900 dark:text-slate-100">{prod.storageType}</span></p>
            <p className="text-slate-500">Rotation strategy: <span className="font-medium text-slate-900 dark:text-slate-100">{prod.expiryTracked ? 'FEFO (First Expired, First Out)' : 'FIFO (First In, First Out)'}</span></p>
            <p className="text-slate-500">Co-mingling restriction: Strict client logical isolation enforced per bin.</p>
          </div>
        )}

        {tab === 'history' && (
          <DataTable
            data={history}
            keyField="transactionId"
            columns={[
              { key: 'timestamp', label: 'Timestamp', mono: true, render: (r) => formatDateTime(r.timestamp) },
              { key: 'transactionType', label: 'Type' },
              { key: 'referenceNumber', label: 'Reference', mono: true },
              { key: 'sourceBin', label: 'From', mono: true },
              { key: 'destinationBin', label: 'To', mono: true },
              { key: 'qtyChange', label: 'Qty Delta', align: 'right', mono: true },
            ]}
          />
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Product Master"
        subtitle="Multi-client SKU catalog with barcode, dimensions, batch/serial policies, and storage rules."
        actions={
          <Button variant="primary" size="sm" onClick={() => setCreateOpen(true)}>
            <Plus className="w-3.5 h-3.5" /> Add Product
          </Button>
        }
      />
      <DataTable
        data={products}
        keyField="productId"
        exportName="nexora-products"
        onRowClick={(p) => navigate(`/products/${p.productId}`)}
        filterOptions={{ label: 'Storage', key: 'storageType', values: ['High-Velocity Pick', 'Ambient Selective', 'Temperature Controlled'] }}
        columns={[
          { key: 'sku', label: 'SKU', mono: true },
          {
            key: 'name',
            label: 'Product Name',
            render: (r) => (
              <div>
                <div className="font-medium text-slate-900 dark:text-slate-100">{r.name}</div>
                <div className="text-[11px] font-mono text-slate-400">{r.barcode}</div>
              </div>
            ),
          },
          { key: 'category', label: 'Category' },
          {
            key: 'clientId',
            label: 'Client',
            render: (r) => clients.find((c) => c.clientId === r.clientId)?.clientName ?? '—',
          },
          { key: 'storageType', label: 'Storage Class' },
          { key: 'tracking', label: 'Tracking', sortable: false, render: (r) => [r.batchTracked && 'Batch', r.serialTracked && 'Serial', r.expiryTracked && 'Expiry'].filter(Boolean).join(' · ') || 'None' },
          { key: 'onHandQty', label: 'On Hand', align: 'right', mono: true, render: (r) => formatNumber(r.onHandQty) },
          { key: 'availableQty', label: 'Available', align: 'right', mono: true, render: (r) => formatNumber(r.availableQty) },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
        ]}
      />

      <ModalDialog
        open={createOpen}
        onClose={() => {
          setCreateOpen(false);
          if (location.pathname === '/products/new') navigate('/products');
        }}
        title="Add Product SKU"
        footer={
          <>
            <Button variant="secondary" onClick={() => setCreateOpen(false)}>Cancel</Button>
            <Button variant="primary" type="submit" form="add-prod-form">Create Product</Button>
          </>
        }
      >
        <form id="add-prod-form" onSubmit={handleCreate} className="grid grid-cols-2 gap-3">
          <FormField label="SKU Code" required>
            <input required className={inputCls} placeholder="ELC-REG-900" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
          </FormField>
          <FormField label="Client">
            <select className={inputCls} value={form.clientId} onChange={(e) => setForm({ ...form, clientId: e.target.value })}>
              {clients.map((c) => <option key={c.clientId} value={c.clientId}>{c.clientName}</option>)}
            </select>
          </FormField>
          <div className="col-span-2">
            <FormField label="Product Name" required>
              <input required className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </FormField>
          </div>
          <FormField label="Category">
            <select className={inputCls} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {PRODUCT_CATEGORIES.map((c) => <option key={c.categoryId} value={c.name}>{c.name}</option>)}
            </select>
          </FormField>
          <FormField label="Storage Class">
            <select className={inputCls} value={form.storageType} onChange={(e) => setForm({ ...form, storageType: e.target.value as StorageType })}>
              <option>High-Velocity Pick</option>
              <option>Ambient Selective</option>
              <option>Temperature Controlled</option>
              <option>Bulk Floor</option>
            </select>
          </FormField>
          <FormField label="UOM">
            <select className={inputCls} value={form.uom} onChange={(e) => setForm({ ...form, uom: e.target.value })}>
              {UOMS.map((u) => <option key={u.uomId} value={u.code}>{u.code} — {u.name}</option>)}
            </select>
          </FormField>
          <FormField label="Unit Price (INR)">
            <input type="number" className={inputCls} value={form.unitPrice} onChange={(e) => setForm({ ...form, unitPrice: e.target.value })} />
          </FormField>
        </form>
      </ModalDialog>
    </div>
  );
}
