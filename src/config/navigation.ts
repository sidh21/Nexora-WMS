import type { LucideIcon } from 'lucide-react';
import {
  LayoutDashboard,
  Building2,
  Warehouse,
  Package,
  ArrowDownToLine,
  ShieldCheck,
  ArrowRightToLine,
  Boxes,
  RefreshCw,
  ArrowUpFromLine,
  Layers,
  ScanBarcode,
  Box,
  Truck,
  RotateCcw,
  Workflow,
  Cpu,
  Users,
  ReceiptIndianRupee,
  Gauge,
  BarChart3,
  Plug,
  Settings,
} from 'lucide-react';

export interface NavItemConfig {
  id: string;
  label: string;
  path: string;
  permission: string;
  badgeCount?: number;
}

export interface NavGroupConfig {
  id: string;
  label: string;
  icon: LucideIcon;
  section: 'Operations' | 'Control & Assets' | 'Commercial' | 'Platform';
  permission: string;
  path?: string;
  children?: NavItemConfig[];
}

/**
 * Centralized, permission-aware navigation configuration.
 * Structured to map directly to an ASP.NET Core GET /api/navigation/menu endpoint.
 */
export const NAVIGATION_CONFIG: NavGroupConfig[] = [
  {
    id: 'dashboard',
    label: 'Control Tower',
    icon: LayoutDashboard,
    section: 'Operations',
    permission: 'dashboard.view',
    path: '/dashboard',
  },
  {
    id: 'clients',
    label: 'Clients',
    icon: Building2,
    section: 'Operations',
    permission: 'clients.view',
    children: [
      { id: 'clients-list', label: 'Client Directory', path: '/clients', permission: 'clients.view' },
      { id: 'clients-new', label: 'Onboard Client', path: '/clients/new', permission: 'clients.create' },
      { id: 'clients-contracts', label: 'Contracts & SLAs', path: '/clients/1/contracts', permission: 'clients.contracts' },
    ],
  },
  {
    id: 'warehouses',
    label: 'Warehouses',
    icon: Warehouse,
    section: 'Operations',
    permission: 'warehouses.view',
    children: [
      { id: 'warehouses-list', label: 'Facility Master', path: '/warehouses', permission: 'warehouses.view' },
      { id: 'warehouses-layout', label: '3D Layout Builder', path: '/warehouses/1/layout', permission: 'warehouses.layout' },
    ],
  },
  {
    id: 'products',
    label: 'Products',
    icon: Package,
    section: 'Operations',
    permission: 'products.view',
    children: [
      { id: 'products-list', label: 'Product Master', path: '/products', permission: 'products.view' },
      { id: 'products-categories', label: 'Categories', path: '/product-categories', permission: 'products.view' },
      { id: 'products-uom', label: 'Units of Measure', path: '/uom', permission: 'products.view' },
    ],
  },
  {
    id: 'inbound',
    label: 'Inbound',
    icon: ArrowDownToLine,
    section: 'Operations',
    permission: 'inbound.view',
    children: [
      { id: 'inbound-po', label: 'Purchase Orders', path: '/inbound/purchase-orders', permission: 'inbound.view' },
      { id: 'inbound-asn', label: 'ASN Schedule', path: '/inbound/asn', permission: 'inbound.view' },
      { id: 'inbound-appointments', label: 'Dock Appointments', path: '/inbound/appointments', permission: 'inbound.view' },
      { id: 'inbound-gate', label: 'Gate-In & Docks', path: '/inbound/gate-in', permission: 'inbound.receive' },
      { id: 'inbound-grn', label: 'Goods Receipts', path: '/inbound/goods-receipts', permission: 'inbound.receive' },
    ],
  },
  {
    id: 'quality',
    label: 'Quality Control',
    icon: ShieldCheck,
    section: 'Operations',
    permission: 'quality.view',
    children: [
      { id: 'qc-dashboard', label: 'QC Overview', path: '/quality/dashboard', permission: 'quality.view' },
      { id: 'qc-inspections', label: 'Inspections', path: '/quality/inspections', permission: 'quality.inspect' },
      { id: 'qc-quarantine', label: 'Quarantine', path: '/quality/quarantine', permission: 'quality.manage' },
      { id: 'qc-ncr', label: 'NCR Reports', path: '/quality/ncr', permission: 'quality.manage' },
    ],
  },
  {
    id: 'putaway',
    label: 'Putaway',
    icon: ArrowRightToLine,
    section: 'Operations',
    permission: 'putaway.view',
    children: [
      { id: 'putaway-dashboard', label: 'Putaway Overview', path: '/putaway/dashboard', permission: 'putaway.view' },
      { id: 'putaway-tasks', label: 'Task Queue', path: '/putaway/tasks', permission: 'putaway.execute' },
      { id: 'putaway-rec', label: 'Bin Recommendations', path: '/putaway/recommendations', permission: 'putaway.view' },
    ],
  },
  {
    id: 'inventory',
    label: 'Inventory',
    icon: Boxes,
    section: 'Operations',
    permission: 'inventory.view',
    children: [
      { id: 'inv-overview', label: 'Overview', path: '/inventory/overview', permission: 'inventory.view' },
      { id: 'inv-stock', label: 'Live Stock', path: '/inventory/stock', permission: 'inventory.view' },
      { id: 'inv-ledger', label: 'Stock Ledger', path: '/inventory/ledger', permission: 'inventory.view' },
      { id: 'inv-batches', label: 'Batch Tracking', path: '/inventory/batches', permission: 'inventory.view' },
      { id: 'inv-serials', label: 'Serial Numbers', path: '/inventory/serials', permission: 'inventory.view' },
      { id: 'inv-transfers', label: 'Transfers', path: '/inventory/transfers', permission: 'inventory.adjust' },
      { id: 'inv-adjustments', label: 'Adjustments', path: '/inventory/adjustments', permission: 'inventory.adjust' },
      { id: 'inv-cycle', label: 'Cycle Counts', path: '/inventory/cycle-count', permission: 'inventory.adjust' },
    ],
  },
  {
    id: 'replenishment',
    label: 'Replenishment',
    icon: RefreshCw,
    section: 'Operations',
    permission: 'inventory.view',
    children: [
      { id: 'rep-rules', label: 'Min/Max Rules', path: '/replenishment/rules', permission: 'inventory.view' },
      { id: 'rep-tasks', label: 'Transfer Tasks', path: '/replenishment/tasks', permission: 'inventory.adjust' },
    ],
  },
  {
    id: 'outbound',
    label: 'Outbound',
    icon: ArrowUpFromLine,
    section: 'Operations',
    permission: 'outbound.view',
    children: [
      { id: 'out-orders', label: 'Sales Orders', path: '/outbound/orders', permission: 'outbound.view' },
      { id: 'out-alloc', label: 'Allocation Engine', path: '/outbound/allocation', permission: 'outbound.allocate' },
      { id: 'out-exc', label: 'Shortage Exceptions', path: '/outbound/exceptions', permission: 'outbound.view' },
    ],
  },
  {
    id: 'waves',
    label: 'Wave Planning',
    icon: Layers,
    section: 'Operations',
    permission: 'outbound.view',
    children: [
      { id: 'wave-list', label: 'Picking Waves', path: '/outbound/waves', permission: 'outbound.allocate' },
    ],
  },
  {
    id: 'picking',
    label: 'Picking',
    icon: ScanBarcode,
    section: 'Operations',
    permission: 'picking.view',
    children: [
      { id: 'pick-tasks', label: 'Pick Task Queue', path: '/picking/tasks', permission: 'picking.view' },
      { id: 'pick-exec', label: 'Scan Execution', path: '/picking/execution', permission: 'picking.execute' },
    ],
  },
  {
    id: 'packing',
    label: 'Packing',
    icon: Box,
    section: 'Operations',
    permission: 'packing.view',
    children: [
      { id: 'pack-stations', label: 'Stations', path: '/packing/stations', permission: 'packing.view' },
      { id: 'pack-orders', label: 'Pack Queue', path: '/packing/orders', permission: 'packing.execute' },
      { id: 'pack-cartons', label: 'Cartonization', path: '/packing/cartons', permission: 'packing.view' },
    ],
  },
  {
    id: 'shipping',
    label: 'Shipping',
    icon: Truck,
    section: 'Operations',
    permission: 'shipping.view',
    children: [
      { id: 'ship-list', label: 'Shipments', path: '/shipping/shipments', permission: 'shipping.view' },
      { id: 'ship-manifests', label: 'Manifests', path: '/shipping/manifests', permission: 'shipping.dispatch' },
      { id: 'ship-loading', label: 'Dock Loading', path: '/shipping/loading', permission: 'shipping.dispatch' },
      { id: 'ship-tracking', label: 'Tracking', path: '/shipping/tracking', permission: 'shipping.view' },
    ],
  },
  {
    id: 'returns',
    label: 'Returns',
    icon: RotateCcw,
    section: 'Operations',
    permission: 'returns.view',
    children: [
      { id: 'ret-orders', label: 'RMA Orders', path: '/returns/orders', permission: 'returns.view' },
      { id: 'ret-rec', label: 'Receiving', path: '/returns/receiving', permission: 'returns.view' },
      { id: 'ret-insp', label: 'Inspection', path: '/returns/inspection', permission: 'returns.view' },
      { id: 'ret-disp', label: 'Disposition', path: '/returns/disposition', permission: 'returns.view' },
    ],
  },
  {
    id: 'automation',
    label: 'Automation Center',
    icon: Workflow,
    section: 'Control & Assets',
    permission: 'automation.view',
    children: [
      { id: 'auto-dash', label: 'Workflow Studio', path: '/automation/dashboard', permission: 'automation.view' },
      { id: 'auto-rules', label: 'Event Rules', path: '/automation/rules', permission: 'automation.manage' },
      { id: 'auto-tasks', label: 'Task Orchestration', path: '/automation/tasks', permission: 'automation.view' },
      { id: 'auto-assign', label: 'Assignments', path: '/automation/task-assignments', permission: 'automation.manage' },
    ],
  },
  {
    id: 'equipment',
    label: 'Equipment',
    icon: Cpu,
    section: 'Control & Assets',
    permission: 'equipment.view',
    children: [
      { id: 'eq-dash', label: 'Fleet Monitor', path: '/equipment/dashboard', permission: 'equipment.view' },
      { id: 'eq-list', label: 'Equipment Master', path: '/equipment/list', permission: 'equipment.view' },
      { id: 'eq-cmd', label: 'Commands', path: '/equipment/commands', permission: 'equipment.command' },
      { id: 'eq-logs', label: 'Event Logs', path: '/equipment/logs', permission: 'equipment.view' },
    ],
  },
  {
    id: 'workforce',
    label: 'Workforce',
    icon: Users,
    section: 'Control & Assets',
    permission: 'workforce.view',
    children: [
      { id: 'wf-emp', label: 'Operators', path: '/workforce/employees', permission: 'workforce.view' },
      { id: 'wf-shifts', label: 'Shifts', path: '/workforce/shifts', permission: 'workforce.view' },
      { id: 'wf-skills', label: 'Skills & Certs', path: '/workforce/skills', permission: 'workforce.view' },
      { id: 'wf-prod', label: 'Productivity', path: '/workforce/productivity', permission: 'workforce.view' },
    ],
  },
  {
    id: 'billing',
    label: 'Billing',
    icon: ReceiptIndianRupee,
    section: 'Commercial',
    permission: 'billing.view',
    children: [
      { id: 'bill-rates', label: 'Rate Cards', path: '/billing/rate-cards', permission: 'billing.view' },
      { id: 'bill-events', label: 'Billable Events', path: '/billing/events', permission: 'billing.view' },
      { id: 'bill-tx', label: 'Transactions', path: '/billing/transactions', permission: 'billing.view' },
      { id: 'bill-inv', label: 'Invoices', path: '/billing/invoices', permission: 'billing.view' },
    ],
  },
  {
    id: 'sla',
    label: 'SLA Management',
    icon: Gauge,
    section: 'Commercial',
    permission: 'sla.view',
    children: [
      { id: 'sla-dash', label: 'Compliance Board', path: '/sla/dashboard', permission: 'sla.view' },
      { id: 'sla-cfg', label: 'SLA Targets', path: '/sla/configuration', permission: 'sla.manage' },
      { id: 'sla-evt', label: 'Breach Events', path: '/sla/events', permission: 'sla.view' },
      { id: 'sla-rep', label: 'Reports', path: '/sla/reports', permission: 'sla.view' },
    ],
  },
  {
    id: 'reports',
    label: 'Analytics',
    icon: BarChart3,
    section: 'Commercial',
    permission: 'reports.view',
    children: [
      { id: 'rep-inv', label: 'Inventory Analytics', path: '/reports/inventory', permission: 'reports.view' },
      { id: 'rep-in', label: 'Inbound Performance', path: '/reports/inbound', permission: 'reports.view' },
      { id: 'rep-out', label: 'Outbound Throughput', path: '/reports/outbound', permission: 'reports.view' },
      { id: 'rep-prod', label: 'Labor Productivity', path: '/reports/productivity', permission: 'reports.view' },
      { id: 'rep-fin', label: 'Financial Summary', path: '/reports/financial', permission: 'reports.view' },
    ],
  },
  {
    id: 'integrations',
    label: 'Integrations',
    icon: Plug,
    section: 'Platform',
    permission: 'admin.view',
    children: [
      { id: 'int-hub', label: 'Connectors', path: '/integrations', permission: 'admin.view' },
      { id: 'int-wh', label: 'Webhooks', path: '/integrations/webhooks', permission: 'admin.view' },
      { id: 'int-logs', label: 'Sync Logs', path: '/integrations/logs', permission: 'admin.view' },
    ],
  },
  {
    id: 'settings',
    label: 'Administration',
    icon: Settings,
    section: 'Platform',
    permission: 'admin.view',
    children: [
      { id: 'set-users', label: 'Users', path: '/settings/users', permission: 'admin.view' },
      { id: 'set-roles', label: 'Roles', path: '/settings/roles', permission: 'admin.view' },
      { id: 'set-perm', label: 'Permissions', path: '/settings/permissions', permission: 'admin.view' },
      { id: 'set-audit', label: 'Audit Trail', path: '/settings/audit', permission: 'admin.view' },
      { id: 'set-notif', label: 'Notifications', path: '/settings/notifications', permission: 'admin.view' },
      { id: 'set-gen', label: 'General', path: '/settings/general', permission: 'admin.view' },
    ],
  },
];

export const ROLE_PERMISSIONS: Record<string, string[]> = {
  'Super Admin': ['*'],
  'Warehouse Manager': [
    'dashboard.view', 'clients.view', 'warehouses.view', 'warehouses.layout',
    'products.view', 'inbound.view', 'inbound.receive', 'quality.view', 'quality.inspect', 'quality.manage',
    'putaway.view', 'putaway.execute', 'inventory.view', 'inventory.adjust',
    'outbound.view', 'outbound.allocate', 'picking.view', 'picking.execute',
    'packing.view', 'packing.execute', 'shipping.view', 'shipping.dispatch',
    'returns.view', 'automation.view', 'equipment.view', 'equipment.command',
    'workforce.view', 'sla.view', 'reports.view',
  ],
  'Operations Lead': [
    'dashboard.view', 'warehouses.view', 'products.view', 'inbound.view', 'inbound.receive',
    'putaway.view', 'putaway.execute', 'inventory.view', 'outbound.view', 'outbound.allocate',
    'picking.view', 'picking.execute', 'packing.view', 'packing.execute', 'shipping.view',
    'equipment.view', 'workforce.view',
  ],
  'QC Inspector': [
    'dashboard.view', 'products.view', 'inbound.view', 'quality.view', 'quality.inspect', 'quality.manage',
    'inventory.view', 'returns.view',
  ],
  'Client Viewer': [
    'dashboard.view', 'products.view', 'inbound.view', 'inventory.view', 'outbound.view', 'shipping.view', 'billing.view', 'sla.view', 'reports.view',
  ],
};

export function hasPermission(userPermissions: string[], required: string): boolean {
  if (userPermissions.includes('*')) return true;
  return userPermissions.includes(required);
}

export function findBreadcrumb(pathname: string): { label: string; path?: string }[] {
  const crumbs: { label: string; path?: string }[] = [{ label: 'Nexora', path: '/dashboard' }];
  if (pathname === '/dashboard' || pathname === '/') {
    crumbs.push({ label: 'Control Tower' });
    return crumbs;
  }
  for (const group of NAVIGATION_CONFIG) {
    if (group.path && pathname.startsWith(group.path)) {
      crumbs.push({ label: group.label, path: group.path });
      return crumbs;
    }
    if (group.children) {
      const exact = group.children.find((c) => c.path === pathname);
      if (exact) {
        crumbs.push({ label: group.label });
        crumbs.push({ label: exact.label, path: exact.path });
        return crumbs;
      }
      const prefix = group.children.find((c) => {
        const base = c.path.split('/').slice(0, 2).join('/');
        return base.length > 1 && pathname.startsWith(base);
      });
      if (prefix && pathname.startsWith(`/${group.id}`)) {
        crumbs.push({ label: group.label });
        const seg = pathname.split('/').filter(Boolean).pop() ?? '';
        crumbs.push({ label: seg.replace(/-/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase()) });
        return crumbs;
      }
    }
  }
  const parts = pathname.split('/').filter(Boolean);
  for (const p of parts) {
    crumbs.push({ label: p.replace(/-/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase()) });
  }
  return crumbs;
}
