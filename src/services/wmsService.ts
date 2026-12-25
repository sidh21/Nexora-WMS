import {
  CLIENTS,
  WAREHOUSES,
  PRODUCTS,
  INVENTORY_BALANCES,
  SALES_ORDERS,
  GOODS_RECEIPTS,
  AUTOMATION_RULES,
} from '@/src/data/mockData';
import type {
  Client,
  Warehouse,
  Product,
  InventoryBalance,
  SalesOrder,
  GoodsReceipt,
  AutomationRule,
} from '@/src/types/wms';

/**
 * Frontend service abstraction layer designed to swap cleanly
 * to an ASP.NET Core Web API backend (e.g. GET /api/v1/warehouses).
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '';

async function mockFetch<T>(data: T, delayMs = 60): Promise<T> {
  if (API_BASE_URL) {
    // Placeholder hook when backend API is connected
    return Promise.resolve(data);
  }
  return new Promise((resolve) => setTimeout(() => resolve(data), delayMs));
}

export const wmsService = {
  getClients: (): Promise<Client[]> => mockFetch(CLIENTS),
  getWarehouses: (): Promise<Warehouse[]> => mockFetch(WAREHOUSES),
  getProducts: (): Promise<Product[]> => mockFetch(PRODUCTS),
  getInventoryBalances: (): Promise<InventoryBalance[]> => mockFetch(INVENTORY_BALANCES),
  getSalesOrders: (): Promise<SalesOrder[]> => mockFetch(SALES_ORDERS),
  getGoodsReceipts: (): Promise<GoodsReceipt[]> => mockFetch(GOODS_RECEIPTS),
  getAutomationRules: (): Promise<AutomationRule[]> => mockFetch(AUTOMATION_RULES),
};
