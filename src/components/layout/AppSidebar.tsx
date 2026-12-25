import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronRight, PanelLeftClose, PanelLeft, X } from 'lucide-react';
import { NAVIGATION_CONFIG, hasPermission, type NavGroupConfig } from '@/src/config/navigation';
import { useAppDispatch, useAppSelector } from '@/src/store';
import { toggleSidebar, setMobileSidebarOpen, setSelectedWarehouseId, setSelectedClientId } from '@/src/store/appSlice';
import { cn } from '@/src/lib/utils';

const SECTIONS: NavGroupConfig['section'][] = ['Operations', 'Control & Assets', 'Commercial', 'Platform'];

export function AppSidebar() {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { sidebarCollapsed, mobileSidebarOpen, currentUser, selectedWarehouseId, selectedClientId } =
    useAppSelector((s) => s.app);
  const warehouses = useAppSelector((s) => s.wms.warehouses);
  const clients = useAppSelector((s) => s.wms.clients);

  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    inbound: true,
    inventory: true,
    outbound: true,
    automation: true,
  });

  const toggleGroup = (id: string) => {
    setExpandedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const permittedGroups = NAVIGATION_CONFIG.filter((g) =>
    hasPermission(currentUser.permissions, g.permission)
  );

  const isGroupActive = (group: NavGroupConfig) => {
    if (group.path && location.pathname === group.path) return true;
    return group.children?.some((c) => location.pathname === c.path || location.pathname.startsWith(`${c.path}/`)) ?? false;
  };

  const sidebarContent = (
    <aside
      className={cn(
        'flex flex-col h-full bg-[#0B1120] text-slate-300 border-r border-slate-800/90 transition-[width] duration-200 ease-out shrink-0',
        sidebarCollapsed ? 'w-[68px]' : 'w-[252px]'
      )}
    >
      {/* Brand Lockup */}
      <div className="flex items-center justify-between h-14 px-3.5 border-b border-slate-800/90 shrink-0">
        <div className={cn('flex items-center gap-2.5 overflow-hidden', sidebarCollapsed && 'justify-center w-full')}>
          {/* Solid isometric cube brand mark */}
          <svg viewBox="0 0 28 28" className="w-7 h-7 shrink-0" aria-hidden="true">
            <polygon points="14,2 25,8.5 14,15 3,8.5" fill="#818CF8" />
            <polygon points="3,8.5 14,15 14,26 3,19.5" fill="#4F46E5" />
            <polygon points="25,8.5 14,15 14,26 25,19.5" fill="#312E81" />
            <polygon points="14,7.2 19,10.1 14,13 9,10.1" fill="#E0E7FF" opacity="0.9" />
          </svg>
          {!sidebarCollapsed && (
            <span className="text-[15px] font-bold tracking-tight text-white whitespace-nowrap">
              NEXORA <span className="font-medium text-indigo-400">WMS</span>
            </span>
          )}
        </div>
        {!sidebarCollapsed && (
          <button
            type="button"
            onClick={() => dispatch(toggleSidebar())}
            className="hidden lg:inline-flex p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
            title="Collapse sidebar"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        )}
        <button
          type="button"
          onClick={() => dispatch(setMobileSidebarOpen(false))}
          className="lg:hidden p-1 rounded text-slate-400 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Expand button when collapsed */}
      {sidebarCollapsed && (
        <button
          type="button"
          onClick={() => dispatch(toggleSidebar())}
          className="hidden lg:flex items-center justify-center py-2 border-b border-slate-800/70 text-slate-400 hover:text-white hover:bg-slate-800/50 cursor-pointer"
          title="Expand sidebar"
        >
          <PanelLeft className="w-4 h-4" />
        </button>
      )}

      {/* Facility & Client Context Selectors */}
      {!sidebarCollapsed && (
        <div className="px-3 py-3 border-b border-slate-800/80 space-y-2 shrink-0">
          <div>
            <label className="block text-[10px] font-medium text-slate-500 mb-1">Active Warehouse</label>
            <select
              value={String(selectedWarehouseId)}
              onChange={(e) =>
                dispatch(
                  setSelectedWarehouseId(e.target.value === 'all' ? 'all' : Number(e.target.value))
                )
              }
              className="w-full h-8 px-2 text-xs bg-[#111827] border border-slate-700/80 rounded-md text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              <option value="all">All Facilities (3)</option>
              {warehouses.map((w) => (
                <option key={w.warehouseId} value={w.warehouseId}>
                  {w.warehouseCode} · {w.city}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-medium text-slate-500 mb-1">Client Scope</label>
            <select
              value={String(selectedClientId)}
              onChange={(e) =>
                dispatch(
                  setSelectedClientId(e.target.value === 'all' ? 'all' : Number(e.target.value))
                )
              }
              className="w-full h-8 px-2 text-xs bg-[#111827] border border-slate-700/80 rounded-md text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              <option value="all">All Clients ({clients.length})</option>
              {clients.map((c) => (
                <option key={c.clientId} value={c.clientId}>
                  {c.clientName}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Navigation Tree */}
      <nav className="flex-1 overflow-y-auto px-2 py-2 space-y-4">
        {SECTIONS.map((section) => {
          const sectionGroups = permittedGroups.filter((g) => g.section === section);
          if (!sectionGroups.length) return null;
          return (
            <div key={section}>
              {!sidebarCollapsed && (
                <div className="px-2.5 mb-1.5 text-[11px] font-medium text-slate-500 tracking-tight">
                  {section}
                </div>
              )}
              <div className="space-y-0.5">
                {sectionGroups.map((group) => {
                  const Icon = group.icon;
                  const active = isGroupActive(group);
                  const expanded = Boolean(expandedGroups[group.id]) || active;

                  if (group.path) {
                    return (
                      <NavLink
                        key={group.id}
                        to={group.path}
                        onClick={() => dispatch(setMobileSidebarOpen(false))}
                        title={sidebarCollapsed ? group.label : undefined}
                        className={({ isActive }) =>
                          cn(
                            'flex items-center gap-2.5 px-2.5 py-2 rounded-md text-[13px] font-medium transition-colors whitespace-nowrap',
                            sidebarCollapsed && 'justify-center px-0',
                            isActive
                              ? 'bg-indigo-600 text-white'
                              : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                          )
                        }
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        {!sidebarCollapsed && <span className="truncate">{group.label}</span>}
                      </NavLink>
                    );
                  }

                  const visibleChildren =
                    group.children?.filter((c) =>
                      hasPermission(currentUser.permissions, c.permission)
                    ) ?? [];

                  return (
                    <div key={group.id}>
                      <button
                        type="button"
                        onClick={() => {
                          if (sidebarCollapsed) {
                            dispatch(toggleSidebar());
                            setExpandedGroups((p) => ({ ...p, [group.id]: true }));
                          } else {
                            toggleGroup(group.id);
                          }
                        }}
                        title={sidebarCollapsed ? group.label : undefined}
                        className={cn(
                          'w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap',
                          sidebarCollapsed && 'justify-center px-0',
                          active
                            ? 'text-white bg-slate-800/80'
                            : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                        )}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <Icon className={cn('w-4 h-4 shrink-0', active && 'text-indigo-400')} />
                          {!sidebarCollapsed && <span className="truncate">{group.label}</span>}
                        </span>
                        {!sidebarCollapsed &&
                          (expanded ? (
                            <ChevronDown className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                          ) : (
                            <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                          ))}
                      </button>

                      {!sidebarCollapsed && expanded && visibleChildren.length > 0 && (
                        <div className="mt-0.5 ml-4 pl-3 border-l border-slate-800 space-y-0.5">
                          {visibleChildren.map((child) => (
                            <NavLink
                              key={child.id}
                              to={child.path}
                              onClick={() => dispatch(setMobileSidebarOpen(false))}
                              className={({ isActive }) =>
                                cn(
                                  'block px-2.5 py-1.5 rounded-md text-[12.5px] transition-colors whitespace-nowrap truncate',
                                  isActive
                                    ? 'text-indigo-300 bg-indigo-500/12 font-medium'
                                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/40'
                                )
                              }
                            >
                              {child.label}
                            </NavLink>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      {/* Bottom User Profile */}
      <div className="p-3 border-t border-slate-800/90 shrink-0">
        <div
          className={cn(
            'flex items-center gap-2.5',
            sidebarCollapsed && 'justify-center'
          )}
        >
          <div className="w-8 h-8 rounded-md bg-indigo-600/25 border border-indigo-500/40 flex items-center justify-center text-xs font-semibold text-indigo-300 shrink-0">
            {currentUser.initials}
          </div>
          {!sidebarCollapsed && (
            <div className="min-w-0 flex-1">
              <div className="text-xs font-semibold text-slate-100 truncate">
                {currentUser.name}
              </div>
              <div className="text-[11px] text-slate-400 truncate">
                {currentUser.role}
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:flex h-screen sticky top-0 shrink-0">{sidebarContent}</div>
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60"
            onClick={() => dispatch(setMobileSidebarOpen(false))}
          />
          <div className="relative z-10 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
