import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight, Play, Pause, Cpu, Zap, ShieldCheck, CheckCircle2, Battery } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/src/store';
import { toggleAutomationRule, assignWarehouseTask } from '@/src/store/wmsSlice';
import {
  PageHeader,
  Button,
  KPIWidget,
  StatusBadge,
  TaskPriorityIndicator,
  ChartPanel,
} from '@/src/components/ui/primitives';
import { DataTable } from '@/src/components/ui/DataTable';
import {
  EQUIPMENT,
  EQUIPMENT_COMMANDS,
  OUTBOX_EVENTS,
  EMPLOYEES,
} from '@/src/data/mockData';
import { cn } from '@/src/lib/utils';
import { toast } from 'sonner';

const WORKFLOW_NODES = [
  { id: 'n1', stage: 'Trigger', title: 'GRN Posted', subtitle: 'GoodsReceipt.Posted', meta: '48 events / 24h', color: '#6366F1' },
  { id: 'n2', stage: 'Condition', title: 'QC Required', subtitle: 'BatchTracked || Value > ₹1L', meta: '91.7% match', color: '#8B5CF6' },
  { id: 'n3', stage: 'Action', title: 'Generate QC Task', subtitle: 'CreateTask(QC_INSPECTION)', meta: 'Avg 142 ms', color: '#F59E0B' },
  { id: 'n4', stage: 'Gate', title: 'QC Accepted', subtitle: 'Disposition == RELEASE', meta: '98.4% pass', color: '#14B8A6' },
  { id: 'n5', stage: 'Action', title: 'Generate Putaway Task', subtitle: 'SlotBin(FEFO / Velocity)', meta: 'AMR dispatched', color: '#0EA5E9' },
  { id: 'n6', stage: 'End', title: 'Putaway Completed', subtitle: 'StockLedger + Available', meta: '2.8h avg cycle', color: '#10B981' },
];

export default function AutomationEquipmentPage() {
  const { pathname } = useLocation();
  const dispatch = useAppDispatch();
  const { automationRules, warehouseTasks } = useAppSelector((s) => s.wms);
  const [selectedNodeId, setSelectedNodeId] = useState('n1');

  // --- WORKFORCE ---
  if (pathname.startsWith('/workforce')) {
    return (
      <div className="space-y-5">
        <PageHeader
          title={
            pathname === '/workforce/shifts'
              ? 'Shift Schedules'
              : pathname === '/workforce/skills'
                ? 'Skills & Certifications'
                : pathname === '/workforce/productivity'
                  ? 'Operator Productivity'
                  : 'Workforce Directory'
          }
          subtitle="Warehouse operators, RF certifications, attendance, and throughput KPIs."
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <KPIWidget label="Active Operators" value={String(EMPLOYEES.filter((e) => e.attendance === 'On Duty').length)} />
          <KPIWidget label="Avg Picks / Hour" value="59.8" delta="+4.2%" deltaType="positive" />
          <KPIWidget label="Tasks Completed Today" value={String(EMPLOYEES.reduce((s, e) => s + e.tasksCompletedToday, 0))} />
          <KPIWidget label="Pick Accuracy" value="99.5%" deltaType="positive" />
        </div>
        <DataTable
          data={EMPLOYEES}
          keyField="employeeId"
          exportName="nexora-workforce"
          columns={[
            { key: 'employeeCode', label: 'Code', mono: true },
            { key: 'name', label: 'Operator' },
            { key: 'role', label: 'Role' },
            { key: 'shift', label: 'Shift', mono: true },
            { key: 'skills', label: 'Certifications', render: (r) => r.skills.join(' · ') },
            { key: 'tasksCompletedToday', label: 'Tasks Today', align: 'right', mono: true },
            { key: 'picksPerHour', label: 'Picks / Hr', align: 'right', mono: true },
            { key: 'accuracyPct', label: 'Accuracy', align: 'right', mono: true, render: (r) => `${r.accuracyPct}%` },
            { key: 'attendance', label: 'Status', render: (r) => <StatusBadge status={r.attendance} /> },
          ]}
        />
      </div>
    );
  }

  // --- EQUIPMENT ---
  if (pathname.startsWith('/equipment')) {
    if (pathname === '/equipment/commands' || pathname === '/equipment/logs') {
      return (
        <div className="space-y-5">
          <PageHeader
            title={pathname === '/equipment/logs' ? 'Equipment Integration Logs' : 'Equipment Command Queue'}
            subtitle="WCS command dispatch, AMR acknowledgements, and round-trip latency."
          />
          <DataTable
            data={EQUIPMENT_COMMANDS}
            keyField="commandId"
            exportName="nexora-equipment-commands"
            columns={[
              { key: 'commandId', label: 'Cmd ID', mono: true },
              { key: 'equipmentCode', label: 'Unit', mono: true },
              { key: 'commandType', label: 'Command', mono: true },
              { key: 'payload', label: 'Payload', mono: true, className: 'max-w-[260px] truncate' },
              { key: 'issuedAt', label: 'Issued At', mono: true },
              { key: 'responseMs', label: 'Latency', align: 'right', mono: true, render: (r) => `${r.responseMs} ms` },
              { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            ]}
          />
        </div>
      );
    }

    return (
      <div className="space-y-5">
        <PageHeader
          title="Equipment Fleet Monitor"
          subtitle="Forklifts, AMRs, AS/RS cranes, conveyors, and RF scanners integrated via WCS bridge."
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <KPIWidget label="Total Assets" value={String(EQUIPMENT.length)} />
          <KPIWidget label="Active Units" value={String(EQUIPMENT.filter((e) => e.status === 'Active').length)} deltaType="positive" />
          <KPIWidget label="Avg Utilization" value="79.5%" />
          <KPIWidget label="Active Faults" value={String(EQUIPMENT.filter((e) => e.status === 'Fault').length)} delta="CNV-02" deltaType="negative" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {EQUIPMENT.map((eq) => (
            <div key={eq.equipmentId} className="surface-card p-4 space-y-3 text-xs">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-md bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                    <Cpu className="w-4 h-4 text-indigo-500" />
                  </div>
                  <div>
                    <div className="font-mono font-semibold text-slate-900 dark:text-slate-100">{eq.equipmentCode}</div>
                    <div className="text-[11px] text-slate-500">{eq.equipmentType}</div>
                  </div>
                </div>
                <StatusBadge status={eq.status} />
              </div>

              <div className="space-y-1.5 pt-1">
                <div className="flex justify-between text-[11.5px]">
                  <span className="text-slate-500">Zone</span>
                  <span className="font-mono text-slate-800 dark:text-slate-200">{eq.currentZone}</span>
                </div>
                <div className="flex justify-between text-[11.5px]">
                  <span className="text-slate-500">Active Task</span>
                  <span className="font-mono text-slate-800 dark:text-slate-200 truncate max-w-[140px]">
                    {eq.activeTask ?? 'Standby'}
                  </span>
                </div>
                {typeof eq.batteryPct === 'number' && (
                  <div className="flex items-center justify-between text-[11.5px]">
                    <span className="text-slate-500 inline-flex items-center gap-1"><Battery className="w-3 h-3" /> Battery</span>
                    <span className={cn('font-mono font-medium', eq.batteryPct < 30 ? 'text-amber-600' : 'text-teal-600')}>
                      {eq.batteryPct}%
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">Util {eq.utilizationPct}%</span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => toast.info(`Ping sent to ${eq.equipmentCode}`, { description: `Health: ${eq.healthStatus} · Heartbeat ${eq.lastHeartbeat}` })}
                >
                  Send Command
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // --- AUTOMATION CENTER ---
  const selectedNode = WORKFLOW_NODES.find((n) => n.id === selectedNodeId) ?? WORKFLOW_NODES[0];

  return (
    <div className="space-y-5">
      <PageHeader
        title={
          pathname === '/automation/rules'
            ? 'Automation Rules'
            : pathname === '/automation/tasks' || pathname === '/automation/task-assignments'
              ? 'Task Orchestration Queue'
              : 'Automation Center'
        }
        subtitle="Event-driven orchestration engine connecting OutboxEvents, rules, equipment commands, and task dependencies."
      />

      {/* Signature Visual Connected Workflow Builder */}
      {(pathname === '/automation/dashboard' || pathname === '/automation/rules') && (
        <ChartPanel
          title="Live Inbound-to-Putaway Workflow Pipeline"
          subtitle="Click any workflow node to inspect event trigger conditions and execution metrics"
        >
          <div className="canvas-grid rounded-md border border-slate-200 dark:border-slate-800 p-4 overflow-x-auto">
            <div className="flex items-center gap-2 min-w-[920px] py-3">
              {WORKFLOW_NODES.map((node, idx) => {
                const active = node.id === selectedNodeId;
                return (
                  <div key={node.id} className="flex items-center gap-2 flex-1">
                    <button
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      className={cn(
                        'w-full text-left p-3 rounded-lg border transition-all cursor-pointer bg-white dark:bg-[#111827]',
                        active
                          ? 'border-indigo-500 ring-2 ring-indigo-500/20 shadow-sm'
                          : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                      )}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10.5px] font-medium text-slate-400">{node.stage}</span>
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: node.color }} />
                      </div>
                      <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                        {node.title}
                      </div>
                      <div className="text-[10.5px] font-mono text-slate-500 mt-1 truncate">
                        {node.subtitle}
                      </div>
                      <div className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 mt-2 pt-1.5 border-t border-slate-100 dark:border-slate-800">
                        {node.meta}
                      </div>
                    </button>
                    {idx < WORKFLOW_NODES.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-indigo-500" />
              <span>Selected Node:</span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">{selectedNode.title}</span>
              <span className="font-mono text-slate-400">({selectedNode.subtitle})</span>
            </div>
            <div className="flex items-center gap-1.5 text-teal-600 dark:text-teal-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>99.2% successful event processing (24h)</span>
            </div>
          </div>
        </ChartPanel>
      )}

      {/* Event Rules */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {automationRules.map((rule) => (
          <div key={rule.automationRuleId} className="surface-card p-4 space-y-2.5 text-xs">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <ShieldCheck className={cn('w-4 h-4', rule.isActive ? 'text-teal-500' : 'text-slate-400')} />
                  <span>{rule.ruleName}</span>
                </div>
                <div className="font-mono text-[11px] text-indigo-600 dark:text-indigo-400 mt-0.5">
                  ON {rule.eventName}
                </div>
              </div>
              <Button
                size="sm"
                variant={rule.isActive ? 'secondary' : 'primary'}
                onClick={() => {
                  dispatch(toggleAutomationRule(rule.automationRuleId));
                  toast.success(`${rule.ruleName} ${rule.isActive ? 'paused' : 'activated'}`);
                }}
              >
                {rule.isActive ? <><Pause className="w-3 h-3" /> Pause</> : <><Play className="w-3 h-3" /> Enable</>}
              </Button>
            </div>
            <p className="text-slate-500 dark:text-slate-400">{rule.description}</p>
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px]">
              <div>
                <span className="text-slate-400 block mb-0.5">Conditions</span>
                <div className="font-mono text-slate-700 dark:text-slate-300">{rule.conditions.join(' ')}</div>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Actions</span>
                <div className="font-mono text-slate-700 dark:text-slate-300">{rule.actions.join(' → ')}</div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1">
              <span>{rule.executions24h} runs · {rule.successRate}% ok · {rule.avgLatencyMs}ms avg</span>
              <span>Last: {rule.lastTriggered}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Task Orchestration Table */}
      <DataTable
        data={warehouseTasks}
        keyField="warehouseTaskId"
        exportName="nexora-tasks"
        columns={[
          { key: 'taskNumber', label: 'Task #', mono: true },
          { key: 'taskType', label: 'Type' },
          { key: 'referenceDoc', label: 'Reference', mono: true },
          { key: 'dependencyTask', label: 'Depends On', mono: true, render: (r) => r.dependencyTask ?? '—' },
          { key: 'priority', label: 'Priority', render: (r) => <TaskPriorityIndicator priority={r.priority} /> },
          { key: 'assignedTo', label: 'Assigned Resource' },
          { key: 'dueAt', label: 'Due', mono: true },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          {
            key: 'act',
            label: '',
            sortable: false,
            align: 'right',
            render: (r) =>
              r.assignedTo === 'Unassigned' ? (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    dispatch(assignWarehouseTask({ taskId: r.warehouseTaskId, assignedTo: 'Rahul Verma' }));
                    toast.success(`Assigned ${r.taskNumber} to Rahul Verma`);
                  }}
                >
                  Auto Assign
                </Button>
              ) : null,
          },
        ]}
      />

      {/* Outbox Events Log */}
      <DataTable
        data={OUTBOX_EVENTS}
        keyField="outboxEventId"
        exportName="nexora-outbox"
        columns={[
          { key: 'outboxEventId', label: 'Event ID', mono: true },
          { key: 'eventType', label: 'Event Type', mono: true },
          { key: 'aggregateId', label: 'Aggregate', mono: true },
          { key: 'payloadSummary', label: 'Payload Summary' },
          { key: 'attempts', label: 'Attempts', align: 'center', mono: true },
          { key: 'createdDate', label: 'Time', mono: true },
          { key: 'processingStatus', label: 'Status', render: (r) => <StatusBadge status={r.processingStatus} /> },
        ]}
      />
    </div>
  );
}
