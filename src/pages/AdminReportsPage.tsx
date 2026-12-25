import { useLocation } from 'react-router-dom';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import { useAppDispatch, useAppSelector } from '@/src/store';
import { switchRole } from '@/src/store/appSlice';
import { ROLE_PERMISSIONS } from '@/src/config/navigation';
import {
  PageHeader,
  Button,
  ChartPanel,
  StatusBadge,
  KPIWidget,
} from '@/src/components/ui/primitives';
import { DataTable } from '@/src/components/ui/DataTable';
import {
  INVENTORY_MOVEMENT_SERIES,
  REVENUE_BY_SERVICE,
  INTEGRATIONS,
  AUDIT_LOGS,
} from '@/src/data/mockData';
import type { UserProfile } from '@/src/types/wms';
import { formatCompactCurrency } from '@/src/lib/utils';
import { toast } from 'sonner';

const USERS_LIST = [
  { id: 1, name: 'Siddhesh Vetal', email: 'siddhesh@nexorawms.com', role: 'Super Admin', facilities: 'All (3)', status: 'Active' },
  { id: 2, name: 'Priya Menon', email: 'priya.m@nexorawms.com', role: 'Warehouse Manager', facilities: 'WH-BOM-02', status: 'Active' },
  { id: 3, name: 'Sandeep Joshi', email: 'sandeep.j@nexorawms.com', role: 'Warehouse Manager', facilities: 'WH-PNQ-01', status: 'Active' },
  { id: 4, name: 'Deepak Patil', email: 'deepak.p@nexorawms.com', role: 'QC Inspector', facilities: 'WH-PNQ-01', status: 'Active' },
  { id: 5, name: 'Rajesh Kulkarni', email: 'rajesh.k@alphaelectronics.in', role: 'Client Viewer', facilities: 'WH-PNQ-01, WH-BLR-03', status: 'Active' },
];

export default function AdminReportsPage() {
  const { pathname } = useLocation();
  const dispatch = useAppDispatch();
  const { theme, currentUser } = useAppSelector((s) => s.app);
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

  // --- REPORTS & ANALYTICS ---
  if (pathname.startsWith('/reports')) {
    return (
      <div className="space-y-5">
        <PageHeader
          title="Reports & Operational Analytics"
          subtitle="Executive throughput trends, inventory accuracy, and revenue mix by 3PL service line."
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <KPIWidget label="Weekly Throughput" value="107,700 units" delta="+6.8%" deltaType="positive" />
          <KPIWidget label="Inventory Accuracy" value="99.6%" delta="+0.1%" deltaType="positive" />
          <KPIWidget label="Order Cycle Time" value="3.4 hrs" delta="-14 min" deltaType="positive" />
          <KPIWidget label="3PL Monthly Revenue" value={formatCompactCurrency(15280000)} delta="+9.2%" deltaType="positive" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <ChartPanel title="Weekly Movement & Accuracy" subtitle="Units received vs shipped (W47–W51)">
            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={INVENTORY_MOVEMENT_SERIES}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                  <XAxis dataKey="week" tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line type="monotone" dataKey="received" name="Received" stroke="#14B8A6" strokeWidth={2} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="shipped" name="Shipped" stroke="#6366F1" strokeWidth={2} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartPanel>
          <ChartPanel title="Revenue by Service Line" subtitle="INR monthly billing mix">
            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={REVENUE_BY_SERVICE}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                  <XAxis dataKey="service" tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1e5).toFixed(0)}L`} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => formatCompactCurrency(Number(v))} />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {REVENUE_BY_SERVICE.map((entry) => (
                      <Cell key={entry.service} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartPanel>
        </div>
      </div>
    );
  }

  // --- INTEGRATIONS ---
  if (pathname.startsWith('/integrations')) {
    return (
      <div className="space-y-5">
        <PageHeader
          title="Integrations & Webhooks"
          subtitle="Enterprise connectors bridging ERP, OMS, Carrier APIs, EDI 214, and WCS equipment controllers."
        />
        <DataTable
          data={INTEGRATIONS}
          keyField="integrationId"
          exportName="nexora-integrations"
          columns={[
            { key: 'name', label: 'Connector' },
            { key: 'category', label: 'Category' },
            { key: 'protocol', label: 'Protocol', mono: true },
            { key: 'endpoint', label: 'Endpoint', mono: true, className: 'max-w-[260px] truncate' },
            { key: 'successRate', label: 'Success Rate', align: 'right', mono: true, render: (r) => `${r.successRate}%` },
            { key: 'lastSync', label: 'Last Sync', mono: true },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            {
              key: 'act',
              label: '',
              sortable: false,
              align: 'right',
              render: (r) => (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => toast.success(`Test ping succeeded for ${r.name}`)}
                >
                  Sync Now
                </Button>
              ),
            },
          ]}
        />
      </div>
    );
  }

  // --- ADMINISTRATION ---
  if (pathname === '/settings/audit') {
    return (
      <div className="space-y-5">
        <PageHeader title="System Audit Trail" subtitle="Immutable log of user actions, security changes, and inventory mutations." />
        <DataTable
          data={AUDIT_LOGS}
          keyField="auditId"
          exportName="nexora-audit"
          columns={[
            { key: 'timestamp', label: 'Timestamp', mono: true },
            { key: 'user', label: 'User' },
            { key: 'role', label: 'Role' },
            { key: 'module', label: 'Module' },
            { key: 'action', label: 'Action' },
            { key: 'entityRef', label: 'Entity', mono: true },
            { key: 'ipAddress', label: 'IP Address', mono: true },
          ]}
        />
      </div>
    );
  }

  if (pathname === '/settings/roles' || pathname === '/settings/permissions') {
    const roles = Object.entries(ROLE_PERMISSIONS);
    return (
      <div className="space-y-5">
        <PageHeader
          title="Roles & Permissions (RBAC)"
          subtitle="Database-driven permission matrix powering dynamic sidebar and route authorization."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {roles.map(([roleName, perms]) => (
            <div key={roleName} className="surface-card p-4 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{roleName}</h3>
                {currentUser.role === roleName && (
                  <span className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400">Active</span>
                )}
              </div>
              <div className="text-[11.5px] font-mono text-slate-500 leading-relaxed">
                {perms.includes('*') ? 'Full unrestricted platform permissions (*)' : perms.join(' · ')}
              </div>
              <Button
                size="sm"
                variant={currentUser.role === roleName ? 'secondary' : 'outline'}
                onClick={() => {
                  dispatch(switchRole(roleName as UserProfile['role']));
                  toast.success(`Previewing application as ${roleName}`);
                }}
              >
                {currentUser.role === roleName ? 'Current Role' : 'Preview Role'}
              </Button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Administration & Users"
        subtitle="Organization users, facility access grants, and workspace configuration."
      />
      <DataTable
        data={USERS_LIST}
        keyField="id"
        exportName="nexora-users"
        columns={[
          { key: 'name', label: 'User Name' },
          { key: 'email', label: 'Email', mono: true },
          { key: 'role', label: 'Assigned Role' },
          { key: 'facilities', label: 'Facility Scope', mono: true },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
        ]}
      />
    </div>
  );
}
