/**
 * Domain types mirroring the Nexora WMS SQL Server ER schema
 * (Organization, Client, Warehouse hierarchy, Inbound/QC, Inventory, Outbound, Automation, Billing, SLA, Admin)
 */

export type InventoryStatus =
  | 'Available'
  | 'Reserved'
  | 'Allocated'
  | 'Picked'
  | 'Blocked'
  | 'Damaged'
  | 'Quarantine'
  | 'InTransit';

export type TaskPriority = 'Critical' | 'High' | 'Medium' | 'Low';

export interface Organization {
  organizationId: number;
  organizationCode: string;
  organizationName: string;
  gstNumber: string;
  isActive: boolean;
}

export interface ClientContract {
  contractId: number;
  clientId: number;
  contractNumber: string;
  startDate: string;
  endDate: string;
  billingCycle: 'Monthly' | 'Fortnightly' | 'Quarterly';
  storageRatePerPalletDay: number;
  handlingRateInbound: number;
  handlingRateOutbound: number;
  slaTargetAccuracy: number;
  slaDispatchHours: number;
  status: 'Active' | 'Expiring' | 'Draft' | 'Terminated';
}

export interface Client {
  clientId: number;
  organizationId: number;
  clientCode: string;
  clientName: string;
  industry: string;
  gstNumber: string;
  panNumber: string;
  contactPerson: string;
  email: string;
  phone: string;
  billingAddress: string;
  status: 'Active' | 'Onboarding' | 'Suspended';
  assignedWarehouseIds: number[];
  totalSkus: number;
  inventoryUnits: number;
  inventoryValue: number;
  openOrders: number;
  slaCompliance: number;
  accentColor: string;
}

export type StorageType =
  | 'Ambient Selective'
  | 'Temperature Controlled'
  | 'High-Velocity Pick'
  | 'Bulk Floor'
  | 'Hazmat Vault'
  | 'Quarantine Cage';

export interface WarehouseBin {
  binId: number;
  warehouseId: number;
  shelfId: number;
  rackId: number;
  aisleId: number;
  zoneId: number;
  binCode: string;
  maxWeight: number;
  maxVolume: number;
  currentWeight: number;
  currentVolume: number;
  occupancyPct: number;
  status: 'Occupied' | 'Partial' | 'Empty' | 'Blocked' | 'Reserved' | 'Quarantine';
  clientId?: number;
  sku?: string;
  quantity?: number;
  storageType: StorageType;
}

export interface WarehouseZone {
  zoneId: number;
  warehouseId: number;
  zoneCode: string;
  zoneName: string;
  storageType: StorageType;
  temperatureRange: string;
  totalBins: number;
  occupiedBins: number;
  aisles: number;
  racksPerAisle: number;
  shelvesPerRack: number;
  clientId?: number;
  color: string;
}

export interface WarehouseDockDoor {
  dockId: number;
  warehouseId: number;
  dockCode: string;
  direction: 'Inbound' | 'Outbound' | 'Cross-Dock';
  status: 'Occupied' | 'Available' | 'Scheduled' | 'Maintenance';
  currentVehicle?: string;
  carrier?: string;
  appointmentRef?: string;
}

export interface Warehouse {
  warehouseId: number;
  organizationId: number;
  warehouseCode: string;
  warehouseName: string;
  city: string;
  state: string;
  address: string;
  totalAreaSqFt: number;
  palletCapacity: number;
  utilizedPallets: number;
  dockCount: number;
  activeZones: number;
  activeClients: number;
  equipmentCount: number;
  isActive: boolean;
  managerName: string;
}

export interface ProductCategory {
  categoryId: number;
  code: string;
  name: string;
  storageClass: StorageType;
  productCount: number;
  hazmatFlag: boolean;
}

export interface UnitOfMeasure {
  uomId: number;
  code: string;
  name: string;
  baseConversion: number;
  dimensionLabel: string;
  isActive: boolean;
}

export interface Product {
  productId: number;
  organizationId: number;
  clientId: number;
  sku: string;
  barcode: string;
  name: string;
  category: string;
  uom: string;
  unitPrice: number;
  weightKg: number;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  storageType: StorageType;
  batchTracked: boolean;
  serialTracked: boolean;
  expiryTracked: boolean;
  shelfLifeDays?: number;
  minStock: number;
  maxStock: number;
  onHandQty: number;
  availableQty: number;
  reservedQty: number;
  status: 'Active' | 'Discontinued' | 'Hold';
}

export interface ProductBatch {
  batchId: number;
  clientId: number;
  productId: number;
  sku: string;
  productName: string;
  batchNumber: string;
  manufacturingDate: string;
  expiryDate: string;
  warehouseId: number;
  binCode: string;
  qty: number;
  status: InventoryStatus;
}

export interface ProductSerial {
  serialId: number;
  clientId: number;
  productId: number;
  sku: string;
  productName: string;
  serialNumber: string;
  batchNumber: string;
  warehouseId: number;
  binCode: string;
  status: InventoryStatus;
  lastMovement: string;
}

export interface PurchaseOrder {
  purchaseOrderId: number;
  organizationId: number;
  clientId: number;
  warehouseId: number;
  poNumber: string;
  supplierName: string;
  poDate: string;
  expectedDate: string;
  lineCount: number;
  orderedQty: number;
  receivedQty: number;
  totalValue: number;
  status: 'Open' | 'ASN Created' | 'Partially Received' | 'Received' | 'Closed';
}

export interface AdvanceShipmentNotice {
  asnId: number;
  purchaseOrderId: number;
  poNumber: string;
  asnNumber: string;
  clientId: number;
  warehouseId: number;
  carrier: string;
  vehicleNumber: string;
  expectedArrival: string;
  expectedQty: number;
  receivedQty: number;
  acceptedQty: number;
  rejectedQty: number;
  pallets: number;
  dockCode?: string;
  status: 'Scheduled' | 'In Transit' | 'At Gate' | 'Unloading' | 'QC Pending' | 'Completed';
}

export interface DockAppointment {
  appointmentId: number;
  warehouseId: number;
  clientId: number;
  dockCode: string;
  asnNumber: string;
  carrier: string;
  vehicleNumber: string;
  driverName: string;
  slotStart: string;
  slotEnd: string;
  direction: 'Inbound' | 'Outbound';
  status: 'Scheduled' | 'Arrived' | 'Docking' | 'Completed' | 'Delayed';
}

export interface GoodsReceipt {
  goodsReceiptId: number;
  grnNumber: string;
  asnNumber: string;
  poNumber: string;
  clientId: number;
  warehouseId: number;
  dockCode: string;
  vehicleNumber: string;
  receiptDate: string;
  expectedQty: number;
  receivedQty: number;
  acceptedQty: number;
  rejectedQty: number;
  pendingQty: number;
  status: 'Draft' | 'Unloading' | 'QC Pending' | 'Posted' | 'Discrepancy';
}

export interface QCInspection {
  qcInspectionId: number;
  inspectionNumber: string;
  grnNumber: string;
  clientId: number;
  warehouseId: number;
  sku: string;
  productName: string;
  batchNumber: string;
  sampleSize: number;
  inspectedQty: number;
  acceptedQty: number;
  rejectedQty: number;
  holdQty: number;
  inspector: string;
  inspectionDate: string;
  status: 'Pending' | 'In Progress' | 'Passed' | 'Conditional' | 'Failed';
  checklist: { parameter: string; spec: string; measured: string; passed: boolean }[];
}

export interface QuarantineItem {
  id: number;
  ncrNumber: string;
  clientId: number;
  warehouseId: number;
  sku: string;
  productName: string;
  batchNumber: string;
  binCode: string;
  qty: number;
  reason: string;
  severity: 'Critical' | 'Major' | 'Minor';
  disposition: 'Pending Review' | 'Return to Vendor' | 'Rework' | 'Scrap' | 'Release';
  createdAt: string;
}

export interface PutawayTask {
  putawayTaskId: number;
  taskNumber: string;
  grnNumber: string;
  clientId: number;
  warehouseId: number;
  sku: string;
  productName: string;
  batchNumber: string;
  qty: number;
  sourceStagingBin: string;
  recommendedBin: string;
  recommendationReason: string;
  binCapacityPct: number;
  strategy: 'FEFO' | 'Zone Velocity' | 'Client Dedicated' | 'Weight Balanced';
  assignedTo: string;
  priority: TaskPriority;
  status: 'Pending' | 'Assigned' | 'In Progress' | 'Completed';
}

export interface InventoryBalance {
  inventoryBalanceId: number;
  organizationId: number;
  clientId: number;
  warehouseId: number;
  zoneCode: string;
  binCode: string;
  productId: number;
  sku: string;
  productName: string;
  batchNumber: string;
  expiryDate?: string;
  status: InventoryStatus;
  onHandQty: number;
  reservedQty: number;
  allocatedQty: number;
  availableQty: number;
  unitValue: number;
  rowVersion: string;
  lastUpdated: string;
}

export interface StockLedgerEntry {
  transactionId: number;
  timestamp: string;
  clientId: number;
  warehouseId: number;
  sku: string;
  productName: string;
  batchNumber: string;
  transactionType:
    | 'GRN Receipt'
    | 'Putaway'
    | 'Pick'
    | 'Replenishment'
    | 'Transfer'
    | 'Adjustment'
    | 'Return Restock'
    | 'QC Hold';
  referenceType: string;
  referenceNumber: string;
  sourceBin: string;
  destinationBin: string;
  qtyChange: number;
  balanceAfter: number;
  performedBy: string;
}

export interface ReplenishmentRule {
  ruleId: number;
  clientId: number;
  warehouseId: number;
  sku: string;
  productName: string;
  pickBin: string;
  reserveBin: string;
  minQty: number;
  maxQty: number;
  currentPickQty: number;
  reserveQty: number;
  triggerStatus: 'Healthy' | 'Reorder' | 'Critical';
  autoTrigger: boolean;
}

export interface SalesOrder {
  salesOrderId: number;
  organizationId: number;
  clientId: number;
  warehouseId: number;
  orderNumber: string;
  customerName: string;
  destinationCity: string;
  orderDate: string;
  slaCutoff: string;
  priority: TaskPriority;
  channel: 'B2B ERP' | 'Distributor Portal' | 'E-Commerce' | 'Dealer API';
  lineCount: number;
  orderedQty: number;
  allocatedQty: number;
  pickedQty: number;
  packedQty: number;
  orderValue: number;
  status:
    | 'New'
    | 'Validated'
    | 'Allocated'
    | 'Partially Allocated'
    | 'In Wave'
    | 'Picking'
    | 'Packing'
    | 'Ready to Ship'
    | 'Dispatched'
    | 'Shortage';
  items: {
    sku: string;
    productName: string;
    orderedQty: number;
    allocatedQty: number;
    pickedQty: number;
    binCode: string;
    unitPrice: number;
  }[];
}

export interface PickingWave {
  pickingWaveId: number;
  waveNumber: string;
  warehouseId: number;
  clientId?: number;
  strategy: 'Batch Picking' | 'Zone Picking' | 'Wave Picking' | 'Single Order';
  orderCount: number;
  orderNumbers: string[];
  totalLines: number;
  totalUnits: number;
  pickedUnits: number;
  estimatedMinutes: number;
  assignedOperators: number;
  priority: TaskPriority;
  scheduledAt: string;
  status: 'Draft' | 'Released' | 'In Progress' | 'Completed';
}

export interface PickTask {
  pickTaskId: number;
  taskNumber: string;
  waveNumber: string;
  orderNumber: string;
  clientId: number;
  warehouseId: number;
  sku: string;
  productName: string;
  barcode: string;
  sourceBin: string;
  requiredQty: number;
  pickedQty: number;
  shortQty: number;
  assignedOperator: string;
  zoneCode: string;
  priority: TaskPriority;
  status: 'Pending' | 'Assigned' | 'In Progress' | 'Picked' | 'Short Picked';
}

export interface PackingOrder {
  packingOrderId: number;
  packNumber: string;
  orderNumber: string;
  clientId: number;
  warehouseId: number;
  stationCode: string;
  operator: string;
  itemCount: number;
  cartonCount: number;
  suggestedCarton: string;
  weightKg: number;
  status: 'Queued' | 'Packing' | 'Verified' | 'Labeled';
}

export interface Shipment {
  shipmentId: number;
  shipmentNumber: string;
  manifestNumber?: string;
  orderNumber: string;
  clientId: number;
  warehouseId: number;
  carrier: string;
  awbNumber: string;
  vehicleNumber?: string;
  dockCode: string;
  cartons: number;
  weightKg: number;
  destination: string;
  dispatchTime?: string;
  eta: string;
  status: 'Ready' | 'Loading' | 'Dispatched' | 'In Transit' | 'Delivered' | 'Delayed';
  trackingEvents: { timestamp: string; location: string; event: string; done: boolean }[];
}

export interface ReturnOrder {
  returnId: number;
  rmaNumber: string;
  originalOrderNumber: string;
  clientId: number;
  warehouseId: number;
  customerName: string;
  sku: string;
  productName: string;
  returnQty: number;
  reason: string;
  disposition: 'Pending' | 'Restock' | 'Repair' | 'Scrap' | 'Supplier Return';
  status: 'Authorized' | 'Received' | 'Inspecting' | 'Dispositioned' | 'Closed';
  receivedDate: string;
}

export interface WarehouseEquipment {
  equipmentId: number;
  warehouseId: number;
  equipmentCode: string;
  name: string;
  equipmentType: 'Forklift' | 'AMR' | 'AS/RS' | 'Conveyor' | 'Scanner' | 'Reach Truck';
  status: 'Active' | 'Idle' | 'Charging' | 'Fault' | 'Maintenance';
  batteryPct?: number;
  currentZone: string;
  activeTask?: string;
  utilizationPct: number;
  healthStatus: 'Healthy' | 'Warning' | 'Critical';
  lastHeartbeat: string;
  position: { x: number; y: number };
}

export interface EquipmentCommand {
  commandId: number;
  equipmentCode: string;
  commandType: 'MOVE_TO_BIN' | 'PICK_PALLET' | 'DROP_STAGING' | 'RETURN_CHARGE' | 'CONVEY_ROUTE';
  payload: string;
  status: 'Acknowledged' | 'Executing' | 'Completed' | 'Failed';
  issuedAt: string;
  responseMs: number;
}

export interface AutomationRule {
  automationRuleId: number;
  organizationId: number;
  ruleName: string;
  eventName: string;
  description: string;
  conditions: string[];
  actions: string[];
  executions24h: number;
  successRate: number;
  avgLatencyMs: number;
  isActive: boolean;
  lastTriggered: string;
}

export interface WarehouseTask {
  warehouseTaskId: number;
  taskNumber: string;
  clientId: number;
  warehouseId: number;
  taskType: 'Putaway' | 'QC Inspection' | 'Picking' | 'Replenishment' | 'Cycle Count' | 'Loading';
  referenceDoc: string;
  priority: TaskPriority;
  assignedTo: string;
  dependencyTask?: string;
  dueAt: string;
  status: 'Queued' | 'Assigned' | 'In Progress' | 'Blocked' | 'Completed' | 'Retrying';
}

export interface OutboxEvent {
  outboxEventId: number;
  eventType: string;
  aggregateId: string;
  payloadSummary: string;
  processingStatus: 'Processed' | 'Pending' | 'Failed' | 'Retrying';
  attempts: number;
  createdDate: string;
}

export interface Employee {
  employeeId: number;
  employeeCode: string;
  name: string;
  role: string;
  warehouseId: number;
  shift: 'Morning (06-14)' | 'Afternoon (14-22)' | 'Night (22-06)';
  skills: string[];
  tasksCompletedToday: number;
  picksPerHour: number;
  accuracyPct: number;
  attendance: 'On Duty' | 'Break' | 'Off Shift' | 'Leave';
}

export interface RateCard {
  rateCardId: number;
  clientId: number;
  code: string;
  serviceType: 'Storage' | 'Receiving' | 'Putaway' | 'Picking' | 'Packing' | 'Shipping';
  unit: string;
  rate: number;
  effectiveFrom: string;
  status: 'Active' | 'Scheduled' | 'Expired';
}

export interface BillableEvent {
  eventId: number;
  eventDate: string;
  clientId: number;
  warehouseId: number;
  serviceType: 'Storage' | 'Receiving' | 'Putaway' | 'Picking' | 'Packing' | 'Shipping';
  referenceDoc: string;
  quantity: number;
  unitRate: number;
  amount: number;
  invoiceStatus: 'Unbilled' | 'Billed' | 'Disputed';
}

export interface Invoice {
  invoiceId: number;
  invoiceNumber: string;
  clientId: number;
  billingPeriod: string;
  subtotal: number;
  gstAmount: number;
  totalAmount: number;
  dueDate: string;
  status: 'Draft' | 'Issued' | 'Paid' | 'Overdue';
}

export interface SLAConfig {
  slaId: number;
  clientId: number;
  metricName: string;
  targetValue: string;
  currentValue: string;
  window: string;
  compliancePct: number;
  breaches30d: number;
  status: 'Healthy' | 'At Risk' | 'Breached';
}

export interface Integration {
  integrationId: number;
  name: string;
  category: 'ERP' | 'OMS' | 'Carrier' | 'Equipment WCS' | 'EDI';
  endpoint: string;
  protocol: string;
  successRate: number;
  lastSync: string;
  status: 'Connected' | 'Degraded' | 'Disconnected';
}

export interface AuditLogEntry {
  auditId: number;
  timestamp: string;
  user: string;
  role: string;
  module: string;
  action: string;
  entityRef: string;
  ipAddress: string;
}

export interface AppNotification {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
  severity: 'info' | 'warning' | 'critical';
  read: boolean;
  route?: string;
}

export interface UserProfile {
  userId: number;
  name: string;
  email: string;
  role: 'Super Admin' | 'Warehouse Manager' | 'Operations Lead' | 'QC Inspector' | 'Client Viewer';
  initials: string;
  permissions: string[];
}
