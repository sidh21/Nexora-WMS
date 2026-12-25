import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  CLIENTS,
  WAREHOUSES,
  PRODUCTS,
  GOODS_RECEIPTS,
  QC_INSPECTIONS,
  PUTAWAY_TASKS,
  INVENTORY_BALANCES,
  SALES_ORDERS,
  PICKING_WAVES,
  PICK_TASKS,
  PACKING_ORDERS,
  SHIPMENTS,
  AUTOMATION_RULES,
  WAREHOUSE_TASKS,
  INVOICES,
} from '@/src/data/mockData';
import type {
  Client,
  Warehouse,
  Product,
  GoodsReceipt,
  QCInspection,
  PutawayTask,
  InventoryBalance,
  SalesOrder,
  PickingWave,
  PickTask,
  PackingOrder,
  Shipment,
  AutomationRule,
  WarehouseTask,
  Invoice,
} from '@/src/types/wms';

interface WmsState {
  clients: Client[];
  warehouses: Warehouse[];
  products: Product[];
  goodsReceipts: GoodsReceipt[];
  qcInspections: QCInspection[];
  putawayTasks: PutawayTask[];
  inventoryBalances: InventoryBalance[];
  salesOrders: SalesOrder[];
  pickingWaves: PickingWave[];
  pickTasks: PickTask[];
  packingOrders: PackingOrder[];
  shipments: Shipment[];
  automationRules: AutomationRule[];
  warehouseTasks: WarehouseTask[];
  invoices: Invoice[];
}

const initialState: WmsState = {
  clients: CLIENTS,
  warehouses: WAREHOUSES,
  products: PRODUCTS,
  goodsReceipts: GOODS_RECEIPTS,
  qcInspections: QC_INSPECTIONS,
  putawayTasks: PUTAWAY_TASKS,
  inventoryBalances: INVENTORY_BALANCES,
  salesOrders: SALES_ORDERS,
  pickingWaves: PICKING_WAVES,
  pickTasks: PICK_TASKS,
  packingOrders: PACKING_ORDERS,
  shipments: SHIPMENTS,
  automationRules: AUTOMATION_RULES,
  warehouseTasks: WAREHOUSE_TASKS,
  invoices: INVOICES,
};

export const wmsSlice = createSlice({
  name: 'wms',
  initialState,
  reducers: {
    addClient(state, action: PayloadAction<Client>) {
      state.clients.unshift(action.payload);
    },
    assignWarehouseToClient(
      state,
      action: PayloadAction<{ clientId: number; warehouseId: number }>
    ) {
      const c = state.clients.find((x) => x.clientId === action.payload.clientId);
      if (c && !c.assignedWarehouseIds.includes(action.payload.warehouseId)) {
        c.assignedWarehouseIds.push(action.payload.warehouseId);
      }
    },
    addWarehouse(state, action: PayloadAction<Warehouse>) {
      state.warehouses.push(action.payload);
    },
    addProduct(state, action: PayloadAction<Product>) {
      state.products.unshift(action.payload);
    },
    createGoodsReceipt(state, action: PayloadAction<GoodsReceipt>) {
      state.goodsReceipts.unshift(action.payload);
    },
    updateQCStatus(
      state,
      action: PayloadAction<{ id: number; status: QCInspection['status'] }>
    ) {
      const q = state.qcInspections.find((x) => x.qcInspectionId === action.payload.id);
      if (q) q.status = action.payload.status;
    },
    completePutawayTask(state, action: PayloadAction<number>) {
      const t = state.putawayTasks.find((x) => x.putawayTaskId === action.payload);
      if (t) t.status = 'Completed';
    },
    allocateSalesOrder(state, action: PayloadAction<number>) {
      const o = state.salesOrders.find((x) => x.salesOrderId === action.payload);
      if (o) {
        o.allocatedQty = o.orderedQty;
        o.status = 'Allocated';
        o.items.forEach((it) => {
          it.allocatedQty = it.orderedQty;
        });
      }
    },
    createPickingWave(state, action: PayloadAction<PickingWave>) {
      state.pickingWaves.unshift(action.payload);
    },
    releasePickingWave(state, action: PayloadAction<number>) {
      const w = state.pickingWaves.find((x) => x.pickingWaveId === action.payload);
      if (w) w.status = 'Released';
    },
    confirmPickTask(
      state,
      action: PayloadAction<{ pickTaskId: number; pickedQty: number }>
    ) {
      const t = state.pickTasks.find((x) => x.pickTaskId === action.payload.pickTaskId);
      if (t) {
        t.pickedQty = action.payload.pickedQty;
        t.shortQty = Math.max(0, t.requiredQty - action.payload.pickedQty);
        t.status = t.shortQty > 0 ? 'Short Picked' : 'Picked';
      }
    },
    updatePackingStatus(
      state,
      action: PayloadAction<{ packingOrderId: number; status: PackingOrder['status'] }>
    ) {
      const p = state.packingOrders.find(
        (x) => x.packingOrderId === action.payload.packingOrderId
      );
      if (p) p.status = action.payload.status;
    },
    dispatchShipment(state, action: PayloadAction<number>) {
      const s = state.shipments.find((x) => x.shipmentId === action.payload);
      if (s) {
        s.status = 'Dispatched';
        s.dispatchTime = new Date().toISOString();
      }
    },
    toggleAutomationRule(state, action: PayloadAction<number>) {
      const r = state.automationRules.find(
        (x) => x.automationRuleId === action.payload
      );
      if (r) r.isActive = !r.isActive;
    },
    assignWarehouseTask(
      state,
      action: PayloadAction<{ taskId: number; assignedTo: string }>
    ) {
      const t = state.warehouseTasks.find(
        (x) => x.warehouseTaskId === action.payload.taskId
      );
      if (t) {
        t.assignedTo = action.payload.assignedTo;
        if (t.status === 'Queued') t.status = 'Assigned';
      }
    },
    createInvoice(state, action: PayloadAction<Invoice>) {
      state.invoices.unshift(action.payload);
    },
    adjustInventory(
      state,
      action: PayloadAction<{ balanceId: number; delta: number }>
    ) {
      const b = state.inventoryBalances.find(
        (x) => x.inventoryBalanceId === action.payload.balanceId
      );
      if (b) {
        b.onHandQty = Math.max(0, b.onHandQty + action.payload.delta);
        b.availableQty = Math.max(0, b.onHandQty - b.reservedQty - b.allocatedQty);
        b.lastUpdated = new Date().toISOString();
      }
    },
  },
});

export const {
  addClient,
  assignWarehouseToClient,
  addWarehouse,
  addProduct,
  createGoodsReceipt,
  updateQCStatus,
  completePutawayTask,
  allocateSalesOrder,
  createPickingWave,
  releasePickingWave,
  confirmPickTask,
  updatePackingStatus,
  dispatchShipment,
  toggleAutomationRule,
  assignWarehouseTask,
  createInvoice,
  adjustInventory,
} = wmsSlice.actions;

export default wmsSlice.reducer;
