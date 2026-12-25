import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { Toaster } from 'sonner';
import { store } from '@/src/store';
import { AppLayout } from '@/src/components/layout/AppLayout';
import { LoadingSkeleton } from '@/src/components/ui/primitives';

const DashboardPage = lazy(() => import('@/src/pages/DashboardPage'));
const ClientsPage = lazy(() => import('@/src/pages/ClientsPage'));
const WarehousesPage = lazy(() => import('@/src/pages/WarehousesPage'));
const ProductsPage = lazy(() => import('@/src/pages/ProductsPage'));
const InboundQCPage = lazy(() => import('@/src/pages/InboundQCPage'));
const InventoryPage = lazy(() => import('@/src/pages/InventoryPage'));
const OutboundPage = lazy(() => import('@/src/pages/OutboundPage'));
const AutomationEquipmentPage = lazy(() => import('@/src/pages/AutomationEquipmentPage'));
const CommercialPage = lazy(() => import('@/src/pages/CommercialPage'));
const AdminReportsPage = lazy(() => import('@/src/pages/AdminReportsPage'));

function PageLoader() {
  return (
    <div className="p-2 space-y-4">
      <div className="h-7 w-56 rounded bg-slate-200/70 dark:bg-slate-800/70 animate-pulse" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-20 rounded-lg bg-slate-200/70 dark:bg-slate-800/70 animate-pulse" />
        ))}
      </div>
      <LoadingSkeleton rows={6} />
    </div>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<DashboardPage />} />

              {/* Clients */}
              <Route path="/clients" element={<ClientsPage />} />
              <Route path="/clients/new" element={<ClientsPage />} />
              <Route path="/clients/:id" element={<ClientsPage />} />
              <Route path="/clients/:id/contracts" element={<ClientsPage />} />

              {/* Warehouses */}
              <Route path="/warehouses" element={<WarehousesPage />} />
              <Route path="/warehouses/:id" element={<WarehousesPage />} />
              <Route path="/warehouses/:id/layout" element={<WarehousesPage />} />

              {/* Products */}
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/new" element={<ProductsPage />} />
              <Route path="/products/:id" element={<ProductsPage />} />
              <Route path="/product-categories" element={<ProductsPage />} />
              <Route path="/uom" element={<ProductsPage />} />

              {/* Inbound, QC & Putaway */}
              <Route path="/inbound/*" element={<InboundQCPage />} />
              <Route path="/quality/*" element={<InboundQCPage />} />
              <Route path="/putaway/*" element={<InboundQCPage />} />

              {/* Inventory & Replenishment */}
              <Route path="/inventory/*" element={<InventoryPage />} />
              <Route path="/replenishment/*" element={<InventoryPage />} />

              {/* Outbound, Waves, Picking, Packing, Shipping & Returns */}
              <Route path="/outbound/orders/:id" element={<OutboundPage />} />
              <Route path="/outbound/waves/:id" element={<OutboundPage />} />
              <Route path="/outbound/*" element={<OutboundPage />} />
              <Route path="/picking/*" element={<OutboundPage />} />
              <Route path="/packing/*" element={<OutboundPage />} />
              <Route path="/shipping/*" element={<OutboundPage />} />
              <Route path="/returns/*" element={<OutboundPage />} />

              {/* Automation, Equipment & Workforce */}
              <Route path="/automation/*" element={<AutomationEquipmentPage />} />
              <Route path="/equipment/*" element={<AutomationEquipmentPage />} />
              <Route path="/workforce/*" element={<AutomationEquipmentPage />} />

              {/* Commercial: Billing & SLA */}
              <Route path="/billing/*" element={<CommercialPage />} />
              <Route path="/sla/*" element={<CommercialPage />} />

              {/* Analytics, Integrations & Administration */}
              <Route path="/reports/*" element={<AdminReportsPage />} />
              <Route path="/integrations/*" element={<AdminReportsPage />} />
              <Route path="/integrations" element={<AdminReportsPage />} />
              <Route path="/settings/*" element={<AdminReportsPage />} />

              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Route>
          </Routes>
        </Suspense>
        <Toaster position="bottom-right" richColors closeButton />
      </BrowserRouter>
    </Provider>
  );
}
