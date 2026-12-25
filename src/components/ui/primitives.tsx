import type { ReactNode, ButtonHTMLAttributes } from 'react';
import { cn } from '@/src/lib/utils';
import type { TaskPriority } from '@/src/types/wms';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
  size?: 'sm' | 'md';
}

export function Button({
  variant = 'secondary',
  size = 'md',
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        'inline-flex items-center justify-center gap-1.5 font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed',
        size === 'sm' ? 'h-8 px-2.5 text-xs' : 'h-9 px-3.5 text-[13px]',
        variant === 'primary' &&
          'bg-indigo-600 text-white hover:bg-indigo-700 border border-indigo-600',
        variant === 'secondary' &&
          'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800',
        variant === 'outline' &&
          'bg-transparent text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800',
        variant === 'ghost' &&
          'bg-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100',
        variant === 'danger' &&
          'bg-red-600 text-white hover:bg-red-700 border border-red-600',
        className
      )}
    />
  );
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  meta?: string;
}

export function PageHeader({ title, subtitle, actions, meta }: PageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
      <div className="min-w-0">
        <div className="flex items-baseline gap-2.5 flex-wrap">
          <h1 className="text-[20px] font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            {title}
          </h1>
          {meta && (
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              {meta}
            </span>
          )}
        </div>
        {subtitle && (
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2 shrink-0 flex-wrap">{actions}</div>}
    </div>
  );
}

interface KPIWidgetProps {
  label: string;
  value: string;
  delta?: string;
  deltaType?: 'positive' | 'negative' | 'neutral';
  hint?: string;
  onClick?: () => void;
}

export function KPIWidget({
  label,
  value,
  delta,
  deltaType = 'neutral',
  hint,
  onClick,
}: KPIWidgetProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'surface-card p-3.5 transition-colors',
        onClick && 'cursor-pointer hover:border-indigo-400 dark:hover:border-indigo-500/70'
      )}
    >
      <div className="text-[11.5px] font-medium text-slate-500 dark:text-slate-400 truncate">
        {label}
      </div>
      <div className="mt-1.5 flex items-baseline justify-between gap-2">
        <span className="text-[20px] font-semibold tracking-tight font-mono tabular-nums text-slate-900 dark:text-slate-50">
          {value}
        </span>
        {delta && (
          <span
            className={cn(
              'text-[11px] font-mono tabular-nums font-medium shrink-0',
              deltaType === 'positive' && 'text-teal-600 dark:text-teal-400',
              deltaType === 'negative' && 'text-red-600 dark:text-red-400',
              deltaType === 'neutral' && 'text-slate-500 dark:text-slate-400'
            )}
          >
            {delta}
          </span>
        )}
      </div>
      {hint && (
        <div className="mt-1 text-[11px] text-slate-400 dark:text-slate-500 truncate">{hint}</div>
      )}
    </div>
  );
}

const STATUS_STYLES: Record<string, { dot: string; text: string }> = {
  // Positive / Active
  Active: { dot: 'bg-teal-500', text: 'text-teal-700 dark:text-teal-400' },
  Available: { dot: 'bg-teal-500', text: 'text-teal-700 dark:text-teal-400' },
  Connected: { dot: 'bg-teal-500', text: 'text-teal-700 dark:text-teal-400' },
  Healthy: { dot: 'bg-teal-500', text: 'text-teal-700 dark:text-teal-400' },
  Passed: { dot: 'bg-teal-500', text: 'text-teal-700 dark:text-teal-400' },
  Completed: { dot: 'bg-teal-500', text: 'text-teal-700 dark:text-teal-400' },
  Delivered: { dot: 'bg-teal-500', text: 'text-teal-700 dark:text-teal-400' },
  Posted: { dot: 'bg-teal-500', text: 'text-teal-700 dark:text-teal-400' },
  Received: { dot: 'bg-teal-500', text: 'text-teal-700 dark:text-teal-400' },
  Paid: { dot: 'bg-teal-500', text: 'text-teal-700 dark:text-teal-400' },
  Processed: { dot: 'bg-teal-500', text: 'text-teal-700 dark:text-teal-400' },
  'On Duty': { dot: 'bg-teal-500', text: 'text-teal-700 dark:text-teal-400' },
  Restock: { dot: 'bg-teal-500', text: 'text-teal-700 dark:text-teal-400' },
  Closed: { dot: 'bg-slate-400', text: 'text-slate-600 dark:text-slate-400' },
  Verified: { dot: 'bg-teal-500', text: 'text-teal-700 dark:text-teal-400' },
  Labeled: { dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-400' },

  // In-flight / Indigo
  Allocated: { dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-400' },
  Reserved: { dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-400' },
  Picked: { dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-400' },
  Picking: { dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-400' },
  Packing: { dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-400' },
  'In Progress': { dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-400' },
  'In Transit': { dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-400' },
  InTransit: { dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-400' },
  Released: { dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-400' },
  Assigned: { dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-400' },
  'Ready to Ship': { dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-400' },
  Dispatched: { dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-400' },
  Issued: { dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-400' },
  Loading: { dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-400' },
  Docking: { dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-400' },
  Executing: { dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-400' },
  Acknowledged: { dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-400' },
  Occupied: { dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-400' },
  'ASN Created': { dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-400' },

  // Warning / Pending
  Pending: { dot: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-400' },
  'QC Pending': { dot: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-400' },
  'Partially Allocated': { dot: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-400' },
  'Partially Received': { dot: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-400' },
  Conditional: { dot: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-400' },
  Quarantine: { dot: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-400' },
  Charging: { dot: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-400' },
  Warning: { dot: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-400' },
  'At Risk': { dot: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-400' },
  Degraded: { dot: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-400' },
  Unloading: { dot: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-400' },
  Expiring: { dot: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-400' },
  Retrying: { dot: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-400' },
  Reorder: { dot: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-400' },
  Onboarding: { dot: 'bg-violet-500', text: 'text-violet-700 dark:text-violet-400' },
  Scheduled: { dot: 'bg-slate-400', text: 'text-slate-600 dark:text-slate-300' },
  Queued: { dot: 'bg-slate-400', text: 'text-slate-600 dark:text-slate-300' },
  Draft: { dot: 'bg-slate-400', text: 'text-slate-600 dark:text-slate-400' },
  Open: { dot: 'bg-slate-400', text: 'text-slate-600 dark:text-slate-300' },
  Unbilled: { dot: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-400' },
  Billed: { dot: 'bg-teal-500', text: 'text-teal-700 dark:text-teal-400' },
  Break: { dot: 'bg-amber-500', text: 'text-amber-700 dark:text-amber-400' },
  Inspecting: { dot: 'bg-indigo-500', text: 'text-indigo-700 dark:text-indigo-400' },
  Authorized: { dot: 'bg-slate-400', text: 'text-slate-600 dark:text-slate-300' },

  // Critical / Blocked
  Blocked: { dot: 'bg-red-500', text: 'text-red-700 dark:text-red-400' },
  Damaged: { dot: 'bg-red-500', text: 'text-red-700 dark:text-red-400' },
  Fault: { dot: 'bg-red-500', text: 'text-red-700 dark:text-red-400' },
  Failed: { dot: 'bg-red-500', text: 'text-red-700 dark:text-red-400' },
  Shortage: { dot: 'bg-red-500', text: 'text-red-700 dark:text-red-400' },
  'Short Picked': { dot: 'bg-red-500', text: 'text-red-700 dark:text-red-400' },
  Discrepancy: { dot: 'bg-red-500', text: 'text-red-700 dark:text-red-400' },
  Overdue: { dot: 'bg-red-500', text: 'text-red-700 dark:text-red-400' },
  Delayed: { dot: 'bg-red-500', text: 'text-red-700 dark:text-red-400' },
  Critical: { dot: 'bg-red-500', text: 'text-red-700 dark:text-red-400' },
  Breached: { dot: 'bg-red-500', text: 'text-red-700 dark:text-red-400' },
  Maintenance: { dot: 'bg-red-500', text: 'text-red-700 dark:text-red-400' },
  Scrap: { dot: 'bg-red-500', text: 'text-red-700 dark:text-red-400' },
  Suspended: { dot: 'bg-red-500', text: 'text-red-700 dark:text-red-400' },
};

/**
 * Clean unboxed status indicator — uses semantic dot + explicit accessible text label.
 */
export function StatusBadge({ status, className }: { status: string; className?: string }) {
  const s = STATUS_STYLES[status] ?? {
    dot: 'bg-slate-400',
    text: 'text-slate-600 dark:text-slate-400',
  };
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap', s.text, className)}>
      <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', s.dot)} aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

export function TaskPriorityIndicator({ priority }: { priority: TaskPriority }) {
  const bars = priority === 'Critical' ? 3 : priority === 'High' ? 2 : priority === 'Medium' ? 1 : 0;
  const color =
    priority === 'Critical'
      ? 'bg-red-500'
      : priority === 'High'
        ? 'bg-amber-500'
        : priority === 'Medium'
          ? 'bg-indigo-500'
          : 'bg-slate-400';
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">
      <span className="inline-flex items-end gap-[2px] h-3" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={cn(
              'w-[3px] rounded-[1px]',
              i === 0 ? 'h-1.5' : i === 1 ? 'h-2' : 'h-3',
              i <= bars ? color : 'bg-slate-200 dark:bg-slate-700'
            )}
          />
        ))}
      </span>
      <span>{priority}</span>
    </span>
  );
}

export function ChartPanel({
  title,
  subtitle,
  actions,
  children,
  className,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn('surface-card flex flex-col overflow-hidden', className)}>
      <div className="flex items-start justify-between gap-3 px-4 py-3 border-b border-slate-100 dark:border-slate-800/90">
        <div className="min-w-0">
          <h2 className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100 truncate">
            {title}
          </h2>
          {subtitle && (
            <p className="text-[11.5px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
        {actions && <div className="shrink-0 flex items-center gap-1.5">{actions}</div>}
      </div>
      <div className="p-4 flex-1 min-h-0">{children}</div>
    </section>
  );
}

export function Tabs<T extends string>({
  tabs,
  active,
  onChange,
  className,
}: {
  tabs: { id: T; label: string; count?: number }[];
  active: T;
  onChange: (id: T) => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex items-center gap-1 border-b border-slate-200 dark:border-slate-800 overflow-x-auto',
        className
      )}
    >
      {tabs.map((t) => {
        const isActive = t.id === active;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onChange(t.id)}
            className={cn(
              'relative px-3 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 -mb-[1px]',
              isActive
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            )}
          >
            {t.label}
            {typeof t.count === 'number' && (
              <span className="ml-1.5 font-mono text-[11px] text-slate-400 tabular-nums">
                {t.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function FormField({
  label,
  required,
  children,
  hint,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="block text-xs font-medium text-slate-700 dark:text-slate-300">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </span>
      {children}
      {hint && <span className="block text-[11px] text-slate-400">{hint}</span>}
    </label>
  );
}

export const inputCls =
  'w-full h-9 px-3 text-[13px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500';

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{title}</div>
      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function LoadingSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-2 animate-pulse">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-9 rounded bg-slate-200/70 dark:bg-slate-800/70" />
      ))}
    </div>
  );
}
