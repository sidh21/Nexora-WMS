import { useLocation } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/src/store';
import { createInvoice } from '@/src/store/wmsSlice';
import {
  PageHeader,
  Button,
  KPIWidget,
  StatusBadge,
} from '@/src/components/ui/primitives';
import { DataTable } from '@/src/components/ui/DataTable';
import { RATE_CARDS, BILLABLE_EVENTS, SLA_CONFIGS } from '@/src/data/mockData';
import { formatCurrency, formatNumber } from '@/src/lib/utils';
import { toast } from 'sonner';

export default function CommercialPage() {
  const { pathname } = useLocation();
  const dispatch = useAppDispatch();
  const { invoices, clients } = useAppSelector((s) => s.wms);
  const clientName = (id: number) => clients.find((c) => c.clientId === id)?.clientName ?? '—';

  if (pathname.startsWith('/sla')) {
    return (
      <div className="space-y-5">
        <PageHeader
          title="SLA Management"
          subtitle="Client-specific receiving, putaway, picking, and dispatch turnaround adherence."
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <KPIWidget label="Overall Compliance" value="98.1%" delta="+0.4%" deltaType="positive" />
          <KPIWidget label="Healthy SLAs" value={String(SLA_CONFIGS.filter((s) => s.status === 'Healthy').length)} />
          <KPIWidget label="At Risk" value={String(SLA_CONFIGS.filter((s) => s.status === 'At Risk').length)} deltaType="negative" />
          <KPIWidget label="Breaches (30d)" value={String(SLA_CONFIGS.reduce((s, x) => s + x.breaches30d, 0))} />
        </div>
        <DataTable
          data={SLA_CONFIGS}
          keyField="slaId"
          exportName="nexora-sla"
          columns={[
            { key: 'clientId', label: 'Client', render: (r) => clientName(r.clientId) },
            { key: 'metricName', label: 'SLA Metric' },
            { key: 'targetValue', label: 'Target', mono: true },
            { key: 'currentValue', label: 'Current', mono: true },
            { key: 'window', label: 'Window' },
            { key: 'compliancePct', label: 'Compliance', align: 'right', mono: true, render: (r) => `${r.compliancePct}%` },
            { key: 'breaches30d', label: 'Breaches', align: 'right', mono: true },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          ]}
        />
      </div>
    );
  }

  if (pathname === '/billing/rate-cards') {
    return (
      <div className="space-y-5">
        <PageHeader title="Client Rate Cards" subtitle="Contracted tariffs for storage, inbound receiving, putaway, picking, packing, and shipping." />
        <DataTable
          data={RATE_CARDS}
          keyField="rateCardId"
          exportName="nexora-rate-cards"
          columns={[
            { key: 'code', label: 'Code', mono: true },
            { key: 'clientId', label: 'Client', render: (r) => clientName(r.clientId) },
            { key: 'serviceType', label: 'Service' },
            { key: 'unit', label: 'Billing Unit' },
            { key: 'rate', label: 'Rate', align: 'right', mono: true, render: (r) => formatCurrency(r.rate) },
            { key: 'effectiveFrom', label: 'Effective From', mono: true },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          ]}
        />
      </div>
    );
  }

  if (pathname === '/billing/events' || pathname === '/billing/transactions') {
    return (
      <div className="space-y-5">
        <PageHeader title="Billable Events Ledger" subtitle="Activity-based billing events captured automatically from warehouse transactions." />
        <DataTable
          data={BILLABLE_EVENTS}
          keyField="eventId"
          exportName="nexora-billable-events"
          columns={[
            { key: 'eventDate', label: 'Date', mono: true },
            { key: 'clientId', label: 'Client', render: (r) => clientName(r.clientId) },
            { key: 'serviceType', label: 'Service' },
            { key: 'referenceDoc', label: 'Reference', mono: true },
            { key: 'quantity', label: 'Qty', align: 'right', mono: true, render: (r) => formatNumber(r.quantity) },
            { key: 'unitRate', label: 'Rate', align: 'right', mono: true, render: (r) => formatCurrency(r.unitRate) },
            { key: 'amount', label: 'Amount', align: 'right', mono: true, render: (r) => formatCurrency(r.amount) },
            { key: 'invoiceStatus', label: 'Status', render: (r) => <StatusBadge status={r.invoiceStatus} /> },
          ]}
        />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Client Invoices"
        subtitle="Generated GST-compliant 3PL invoices across storage and fulfillment charges."
        actions={
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              const invNo = `INV-2026-${1205 + invoices.length}`;
              dispatch(
                createInvoice({
                  invoiceId: invoices.length + 1,
                  invoiceNumber: invNo,
                  clientId: 1,
                  billingPeriod: 'Dec 2026',
                  subtotal: 186180,
                  gstAmount: 33512,
                  totalAmount: 219692,
                  dueDate: '2027-01-15',
                  status: 'Draft',
                })
              );
              toast.success(`Draft invoice ${invNo} generated from unbilled events`);
            }}
          >
            <Plus className="w-3.5 h-3.5" /> Generate Invoice
          </Button>
        }
      />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KPIWidget label="Total Billed (Month)" value={formatCurrency(invoices.reduce((s, i) => s + i.totalAmount, 0))} />
        <KPIWidget label="Paid" value={formatCurrency(invoices.filter((i) => i.status === 'Paid').reduce((s, i) => s + i.totalAmount, 0))} deltaType="positive" />
        <KPIWidget label="Overdue" value={formatCurrency(invoices.filter((i) => i.status === 'Overdue').reduce((s, i) => s + i.totalAmount, 0))} deltaType="negative" />
        <KPIWidget label="Unbilled Events" value={String(BILLABLE_EVENTS.filter((b) => b.invoiceStatus === 'Unbilled').length)} />
      </div>
      <DataTable
        data={invoices}
        keyField="invoiceId"
        exportName="nexora-invoices"
        columns={[
          { key: 'invoiceNumber', label: 'Invoice #', mono: true },
          { key: 'clientId', label: 'Client', render: (r) => clientName(r.clientId) },
          { key: 'billingPeriod', label: 'Period' },
          { key: 'subtotal', label: 'Subtotal', align: 'right', mono: true, render: (r) => formatCurrency(r.subtotal) },
          { key: 'gstAmount', label: 'GST (18%)', align: 'right', mono: true, render: (r) => formatCurrency(r.gstAmount) },
          { key: 'totalAmount', label: 'Total', align: 'right', mono: true, render: (r) => formatCurrency(r.totalAmount) },
          { key: 'dueDate', label: 'Due Date', mono: true },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
        ]}
      />
    </div>
  );
}
