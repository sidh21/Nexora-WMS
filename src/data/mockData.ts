import type {
  Organization,
  Client,
  ClientContract,
  Warehouse,
  WarehouseZone,
  WarehouseBin,
  WarehouseDockDoor,
  ProductCategory,
  UnitOfMeasure,
  Product,
  ProductBatch,
  ProductSerial,
  PurchaseOrder,
  AdvanceShipmentNotice,
  DockAppointment,
  GoodsReceipt,
  QCInspection,
  QuarantineItem,
  PutawayTask,
  InventoryBalance,
  StockLedgerEntry,
  ReplenishmentRule,
  SalesOrder,
  PickingWave,
  PickTask,
  PackingOrder,
  Shipment,
  ReturnOrder,
  WarehouseEquipment,
  EquipmentCommand,
  AutomationRule,
  WarehouseTask,
  OutboxEvent,
  Employee,
  RateCard,
  BillableEvent,
  Invoice,
  SLAConfig,
  Integration,
  AuditLogEntry,
  AppNotification,
} from '@/src/types/wms';

export const ORGANIZATIONS: Organization[] = [
  {
    organizationId: 1,
    organizationCode: 'NXR-IN-01',
    organizationName: 'Nexora Logistics India Pvt. Ltd.',
    gstNumber: '27AAACN8923K1Z5',
    isActive: true,
  },
  {
    organizationId: 2,
    organizationCode: 'NXR-APAC-02',
    organizationName: 'Nexora Supply Chain APAC',
    gstNumber: '29AAACN8923K2Z1',
    isActive: true,
  },
];

export const CLIENTS: Client[] = [
  {
    clientId: 1,
    organizationId: 1,
    clientCode: 'CLI-ALP',
    clientName: 'Alpha Electronics',
    industry: 'Consumer & Industrial Electronics',
    gstNumber: '27AABCA4521M1Z8',
    panNumber: 'AABCA4521M',
    contactPerson: 'Rajesh Kulkarni',
    email: 'rajesh.k@alphaelectronics.in',
    phone: '+91 20 6721 4400',
    billingAddress: 'Plot 14, Hinjewadi Phase II, Pune, MH 411057',
    status: 'Active',
    assignedWarehouseIds: [1, 2, 3],
    totalSkus: 418,
    inventoryUnits: 84250,
    inventoryValue: 184500000,
    openOrders: 64,
    slaCompliance: 99.1,
    accentColor: '#6366F1',
  },
  {
    clientId: 2,
    organizationId: 1,
    clientCode: 'CLI-BET',
    clientName: 'Beta Automotive',
    industry: 'Precision Auto Components',
    gstNumber: '27AADCB9012L1Z3',
    panNumber: 'AADCB9012L',
    contactPerson: 'Meera Deshmukh',
    email: 'm.deshmukh@betaauto.co.in',
    phone: '+91 20 6604 8920',
    billingAddress: 'Chakan Industrial Area, Phase IV, Pune, MH 410501',
    status: 'Active',
    assignedWarehouseIds: [1, 3],
    totalSkus: 612,
    inventoryUnits: 129480,
    inventoryValue: 268200000,
    openOrders: 48,
    slaCompliance: 97.6,
    accentColor: '#14B8A6',
  },
  {
    clientId: 3,
    organizationId: 1,
    clientCode: 'CLI-GAM',
    clientName: 'Gamma Retail',
    industry: 'Omnichannel FMCG & Home Goods',
    gstNumber: '27AAECG3345P1Z9',
    panNumber: 'AAECG3345P',
    contactPerson: 'Vikram Nair',
    email: 'vnair@gammaretail.com',
    phone: '+91 22 4912 7700',
    billingAddress: 'Lower Parel Commercial Hub, Mumbai, MH 400013',
    status: 'Active',
    assignedWarehouseIds: [2, 3],
    totalSkus: 904,
    inventoryUnits: 162900,
    inventoryValue: 94700000,
    openOrders: 92,
    slaCompliance: 96.4,
    accentColor: '#F59E0B',
  },
  {
    clientId: 4,
    organizationId: 1,
    clientCode: 'CLI-DEL',
    clientName: 'Delta MedTech',
    industry: 'Diagnostic & Surgical Devices',
    gstNumber: '29AABCD7782R1Z2',
    panNumber: 'AABCD7782R',
    contactPerson: 'Ananya Rao',
    email: 'ananya.rao@deltamedtech.in',
    phone: '+91 80 4120 5580',
    billingAddress: 'Electronic City Phase I, Bengaluru, KA 560100',
    status: 'Onboarding',
    assignedWarehouseIds: [3],
    totalSkus: 126,
    inventoryUnits: 11400,
    inventoryValue: 61200000,
    openOrders: 9,
    slaCompliance: 99.8,
    accentColor: '#8B5CF6',
  },
];

export const CLIENT_CONTRACTS: ClientContract[] = [
  {
    contractId: 101,
    clientId: 1,
    contractNumber: 'CTR-2025-ALP-01',
    startDate: '2025-04-01',
    endDate: '2027-03-31',
    billingCycle: 'Monthly',
    storageRatePerPalletDay: 58,
    handlingRateInbound: 145,
    handlingRateOutbound: 172,
    slaTargetAccuracy: 99.5,
    slaDispatchHours: 4,
    status: 'Active',
  },
  {
    contractId: 102,
    clientId: 2,
    contractNumber: 'CTR-2025-BET-02',
    startDate: '2025-01-01',
    endDate: '2027-12-31',
    billingCycle: 'Monthly',
    storageRatePerPalletDay: 64,
    handlingRateInbound: 160,
    handlingRateOutbound: 185,
    slaTargetAccuracy: 99.2,
    slaDispatchHours: 6,
    status: 'Active',
  },
  {
    contractId: 103,
    clientId: 3,
    contractNumber: 'CTR-2024-GAM-03',
    startDate: '2024-06-01',
    endDate: '2027-01-31',
    billingCycle: 'Fortnightly',
    storageRatePerPalletDay: 42,
    handlingRateInbound: 95,
    handlingRateOutbound: 118,
    slaTargetAccuracy: 98.8,
    slaDispatchHours: 3,
    status: 'Expiring',
  },
  {
    contractId: 104,
    clientId: 4,
    contractNumber: 'CTR-2026-DEL-04',
    startDate: '2026-10-01',
    endDate: '2028-09-30',
    billingCycle: 'Monthly',
    storageRatePerPalletDay: 92,
    handlingRateInbound: 210,
    handlingRateOutbound: 245,
    slaTargetAccuracy: 99.9,
    slaDispatchHours: 2,
    status: 'Active',
  },
];

export const WAREHOUSES: Warehouse[] = [
  {
    warehouseId: 1,
    organizationId: 1,
    warehouseCode: 'WH-PNQ-01',
    warehouseName: 'Pune Distribution Center',
    city: 'Pune',
    state: 'Maharashtra',
    address: 'Indospace Logistics Park, Chakan Phase II, Pune 410501',
    totalAreaSqFt: 240000,
    palletCapacity: 18400,
    utilizedPallets: 15120,
    dockCount: 16,
    activeZones: 6,
    activeClients: 2,
    equipmentCount: 28,
    isActive: true,
    managerName: 'Sandeep Joshi',
  },
  {
    warehouseId: 2,
    organizationId: 1,
    warehouseCode: 'WH-BOM-02',
    warehouseName: 'Mumbai Fulfillment Center',
    city: 'Bhiwandi',
    state: 'Maharashtra',
    address: 'ESR Logistics Hub, NH-3 Padgha, Bhiwandi 421101',
    totalAreaSqFt: 195000,
    palletCapacity: 14200,
    utilizedPallets: 12080,
    dockCount: 14,
    activeZones: 5,
    activeClients: 2,
    equipmentCount: 22,
    isActive: true,
    managerName: 'Priya Menon',
  },
  {
    warehouseId: 3,
    organizationId: 1,
    warehouseCode: 'WH-BLR-03',
    warehouseName: 'Bangalore Logistics Hub',
    city: 'Bengaluru',
    state: 'Karnataka',
    address: 'Hoskote Industrial Corridor, NH-75, Bengaluru 562114',
    totalAreaSqFt: 280000,
    palletCapacity: 22000,
    utilizedPallets: 16940,
    dockCount: 20,
    activeZones: 7,
    activeClients: 4,
    equipmentCount: 34,
    isActive: true,
    managerName: 'Karthik Subramanian',
  },
];

export const WAREHOUSE_ZONES: WarehouseZone[] = [
  {
    zoneId: 1,
    warehouseId: 1,
    zoneCode: 'ZA',
    zoneName: 'Zone A — High-Velocity Pick',
    storageType: 'High-Velocity Pick',
    temperatureRange: '18–24°C',
    totalBins: 480,
    occupiedBins: 432,
    aisles: 6,
    racksPerAisle: 10,
    shelvesPerRack: 4,
    clientId: 1,
    color: '#6366F1',
  },
  {
    zoneId: 2,
    warehouseId: 1,
    zoneCode: 'ZB',
    zoneName: 'Zone B — Automotive Heavy Racks',
    storageType: 'Ambient Selective',
    temperatureRange: 'Ambient',
    totalBins: 640,
    occupiedBins: 558,
    aisles: 8,
    racksPerAisle: 10,
    shelvesPerRack: 4,
    clientId: 2,
    color: '#14B8A6',
  },
  {
    zoneId: 3,
    warehouseId: 1,
    zoneCode: 'ZC',
    zoneName: 'Zone C — Precision Electronics Vault',
    storageType: 'Temperature Controlled',
    temperatureRange: '16–20°C / 40% RH',
    totalBins: 320,
    occupiedBins: 274,
    aisles: 4,
    racksPerAisle: 10,
    shelvesPerRack: 4,
    clientId: 1,
    color: '#8B5CF6',
  },
  {
    zoneId: 4,
    warehouseId: 1,
    zoneCode: 'ZD',
    zoneName: 'Zone D — Bulk Floor Reserve',
    storageType: 'Bulk Floor',
    temperatureRange: 'Ambient',
    totalBins: 180,
    occupiedBins: 128,
    aisles: 3,
    racksPerAisle: 6,
    shelvesPerRack: 2,
    clientId: 2,
    color: '#0EA5E9',
  },
  {
    zoneId: 5,
    warehouseId: 1,
    zoneCode: 'ZQ',
    zoneName: 'Zone Q — QC & Quarantine Cage',
    storageType: 'Quarantine Cage',
    temperatureRange: '18–25°C',
    totalBins: 64,
    occupiedBins: 24,
    aisles: 2,
    racksPerAisle: 4,
    shelvesPerRack: 4,
    color: '#F59E0B',
  },
  {
    zoneId: 6,
    warehouseId: 2,
    zoneCode: 'MA',
    zoneName: 'Zone A — FMCG Fast Pick',
    storageType: 'High-Velocity Pick',
    temperatureRange: 'Ambient',
    totalBins: 560,
    occupiedBins: 504,
    aisles: 7,
    racksPerAisle: 10,
    shelvesPerRack: 4,
    clientId: 3,
    color: '#F59E0B',
  },
  {
    zoneId: 7,
    warehouseId: 3,
    zoneCode: 'BA',
    zoneName: 'Zone A — Cleanroom MedTech',
    storageType: 'Temperature Controlled',
    temperatureRange: '2–8°C',
    totalBins: 240,
    occupiedBins: 182,
    aisles: 4,
    racksPerAisle: 8,
    shelvesPerRack: 4,
    clientId: 4,
    color: '#8B5CF6',
  },
];

export const DOCK_DOORS: WarehouseDockDoor[] = [
  { dockId: 1, warehouseId: 1, dockCode: 'D-01', direction: 'Inbound', status: 'Occupied', currentVehicle: 'MH-14-HG-8821', carrier: 'BlueDart Surface', appointmentRef: 'ASN-2026-4418' },
  { dockId: 2, warehouseId: 1, dockCode: 'D-02', direction: 'Inbound', status: 'Occupied', currentVehicle: 'MH-12-PQ-3310', carrier: 'TCI Express', appointmentRef: 'ASN-2026-4419' },
  { dockId: 3, warehouseId: 1, dockCode: 'D-03', direction: 'Inbound', status: 'Scheduled', carrier: 'Delhivery Freight', appointmentRef: 'ASN-2026-4422' },
  { dockId: 4, warehouseId: 1, dockCode: 'D-04', direction: 'Cross-Dock', status: 'Available' },
  { dockId: 5, warehouseId: 1, dockCode: 'D-05', direction: 'Outbound', status: 'Occupied', currentVehicle: 'MH-43-BK-1094', carrier: 'Safexpress', appointmentRef: 'SHP-2026-9012' },
  { dockId: 6, warehouseId: 1, dockCode: 'D-06', direction: 'Outbound', status: 'Occupied', currentVehicle: 'KA-01-AG-5540', carrier: 'VRL Logistics', appointmentRef: 'SHP-2026-9015' },
  { dockId: 7, warehouseId: 1, dockCode: 'D-07', direction: 'Outbound', status: 'Available' },
  { dockId: 8, warehouseId: 1, dockCode: 'D-08', direction: 'Outbound', status: 'Maintenance' },
  { dockId: 9, warehouseId: 2, dockCode: 'D-01', direction: 'Inbound', status: 'Occupied', currentVehicle: 'MH-04-JK-7722', carrier: 'Rivigo', appointmentRef: 'ASN-2026-4425' },
  { dockId: 10, warehouseId: 3, dockCode: 'D-01', direction: 'Outbound', status: 'Scheduled', carrier: 'BlueDart Air', appointmentRef: 'SHP-2026-9019' },
];

// Deterministic realistic bin generator for Warehouse Layout Builder & 3D Twin
export const WAREHOUSE_BINS: WarehouseBin[] = (() => {
  const bins: WarehouseBin[] = [];
  let id = 1;
  const pnZones = [
    { zoneId: 1, code: 'ZA', aisles: 4, racks: 6, shelves: 4, storageType: 'High-Velocity Pick' as const, clientId: 1, skus: ['ELC-MCU-884', 'ELC-PWR-220', 'ELC-SNS-510'] },
    { zoneId: 2, code: 'ZB', aisles: 4, racks: 6, shelves: 4, storageType: 'Ambient Selective' as const, clientId: 2, skus: ['AUT-BRG-6205', 'AUT-BRG-6308', 'AUT-CLP-114'] },
    { zoneId: 3, code: 'ZC', aisles: 2, racks: 5, shelves: 4, storageType: 'Temperature Controlled' as const, clientId: 1, skus: ['ELC-SNS-902', 'ELC-OPT-301'] },
    { zoneId: 5, code: 'ZQ', aisles: 2, racks: 4, shelves: 3, storageType: 'Quarantine Cage' as const, clientId: 2, skus: ['AUT-BRG-6205'] },
  ];
  for (const z of pnZones) {
    for (let a = 1; a <= z.aisles; a++) {
      for (let r = 1; r <= z.racks; r++) {
        for (let s = 1; s <= z.shelves; s++) {
          const seed = (id * 37 + a * 13 + r * 7 + s * 3) % 100;
          let status: WarehouseBin['status'] = 'Occupied';
          let occ = 65 + (seed % 34);
          if (z.code === 'ZQ') {
            status = seed % 3 === 0 ? 'Quarantine' : 'Empty';
            occ = status === 'Empty' ? 0 : 40 + (seed % 40);
          } else if (seed < 14) {
            status = 'Empty';
            occ = 0;
          } else if (seed < 20) {
            status = 'Reserved';
            occ = 30;
          } else if (seed < 23) {
            status = 'Blocked';
            occ = 0;
          } else if (seed < 44) {
            status = 'Partial';
            occ = 25 + (seed % 38);
          }
          const maxWeight = z.code === 'ZB' ? 1500 : 600;
          const maxVolume = z.code === 'ZB' ? 2.4 : 1.2;
          bins.push({
            binId: id,
            warehouseId: 1,
            zoneId: z.zoneId,
            aisleId: a,
            rackId: r,
            shelfId: s,
            binCode: `${z.code}-A${String(a).padStart(2, '0')}-R${String(r).padStart(2, '0')}-S${s}`,
            maxWeight,
            maxVolume,
            currentWeight: Math.round((maxWeight * occ) / 100),
            currentVolume: Number(((maxVolume * occ) / 100).toFixed(2)),
            occupancyPct: occ,
            status,
            clientId: status === 'Empty' ? undefined : z.clientId,
            sku: status === 'Empty' || status === 'Blocked' ? undefined : z.skus[seed % z.skus.length],
            quantity: status === 'Empty' || status === 'Blocked' ? 0 : 40 + (seed * 6),
            storageType: z.storageType,
          });
          id++;
        }
      }
    }
  }
  return bins;
})();

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  { categoryId: 1, code: 'CAT-ELC', name: 'Electronic Components', storageClass: 'High-Velocity Pick', productCount: 248, hazmatFlag: false },
  { categoryId: 2, code: 'CAT-AUT', name: 'Automotive Bearings', storageClass: 'Ambient Selective', productCount: 386, hazmatFlag: false },
  { categoryId: 3, code: 'CAT-SNS', name: 'Industrial Sensors', storageClass: 'Temperature Controlled', productCount: 170, hazmatFlag: false },
  { categoryId: 4, code: 'CAT-RET', name: 'Consumer Products', storageClass: 'High-Velocity Pick', productCount: 904, hazmatFlag: false },
  { categoryId: 5, code: 'CAT-MED', name: 'Diagnostic Devices', storageClass: 'Temperature Controlled', productCount: 126, hazmatFlag: false },
  { categoryId: 6, code: 'CAT-LUB', name: 'Specialty Lubricants', storageClass: 'Hazmat Vault', productCount: 44, hazmatFlag: true },
];

export const UOMS: UnitOfMeasure[] = [
  { uomId: 1, code: 'EA', name: 'Each (Single Unit)', baseConversion: 1, dimensionLabel: 'Base', isActive: true },
  { uomId: 2, code: 'BOX', name: 'Inner Box (12 EA)', baseConversion: 12, dimensionLabel: '30 × 20 × 15 cm', isActive: true },
  { uomId: 3, code: 'CTN', name: 'Master Carton (48 EA)', baseConversion: 48, dimensionLabel: '60 × 40 × 35 cm', isActive: true },
  { uomId: 4, code: 'PLT', name: 'Euro Pallet (960 EA)', baseConversion: 960, dimensionLabel: '120 × 80 × 150 cm', isActive: true },
  { uomId: 5, code: 'KG', name: 'Kilogram', baseConversion: 1, dimensionLabel: 'Mass', isActive: true },
];

export const PRODUCTS: Product[] = [
  {
    productId: 1, organizationId: 1, clientId: 1, sku: 'ELC-MCU-884', barcode: '8901234560012',
    name: '32-Bit ARM Industrial MCU Module', category: 'Electronic Components', uom: 'EA', unitPrice: 1450,
    weightKg: 0.14, lengthCm: 12, widthCm: 8, heightCm: 3, storageType: 'High-Velocity Pick',
    batchTracked: true, serialTracked: true, expiryTracked: false, minStock: 1200, maxStock: 8000,
    onHandQty: 6420, availableQty: 5180, reservedQty: 1240, status: 'Active',
  },
  {
    productId: 2, organizationId: 1, clientId: 1, sku: 'ELC-PWR-220', barcode: '8901234560029',
    name: '24V DIN-Rail Switching Power Supply', category: 'Electronic Components', uom: 'EA', unitPrice: 3200,
    weightKg: 0.85, lengthCm: 16, widthCm: 12, heightCm: 10, storageType: 'High-Velocity Pick',
    batchTracked: true, serialTracked: true, expiryTracked: false, minStock: 400, maxStock: 2500,
    onHandQty: 1840, availableQty: 1510, reservedQty: 330, status: 'Active',
  },
  {
    productId: 3, organizationId: 1, clientId: 1, sku: 'ELC-SNS-902', barcode: '8901234560036',
    name: 'Optical Laser Distance Sensor IP67', category: 'Industrial Sensors', uom: 'EA', unitPrice: 8900,
    weightKg: 0.42, lengthCm: 14, widthCm: 10, heightCm: 6, storageType: 'Temperature Controlled',
    batchTracked: true, serialTracked: true, expiryTracked: true, shelfLifeDays: 1095, minStock: 200, maxStock: 1200,
    onHandQty: 745, availableQty: 615, reservedQty: 130, status: 'Active',
  },
  {
    productId: 4, organizationId: 1, clientId: 2, sku: 'AUT-BRG-6205', barcode: '8902345670041',
    name: 'Deep Groove Ball Bearing 6205-2RS', category: 'Automotive Bearings', uom: 'EA', unitPrice: 480,
    weightKg: 0.13, lengthCm: 6, widthCm: 6, heightCm: 2, storageType: 'Ambient Selective',
    batchTracked: true, serialTracked: false, expiryTracked: false, minStock: 5000, maxStock: 30000,
    onHandQty: 22400, availableQty: 18900, reservedQty: 3500, status: 'Active',
  },
  {
    productId: 5, organizationId: 1, clientId: 2, sku: 'AUT-BRG-6308', barcode: '8902345670058',
    name: 'Tapered Roller Bearing 6308-ZZ', category: 'Automotive Bearings', uom: 'EA', unitPrice: 1240,
    weightKg: 0.62, lengthCm: 10, widthCm: 10, heightCm: 3, storageType: 'Ambient Selective',
    batchTracked: true, serialTracked: false, expiryTracked: false, minStock: 2000, maxStock: 14000,
    onHandQty: 9650, availableQty: 8120, reservedQty: 1530, status: 'Active',
  },
  {
    productId: 6, organizationId: 1, clientId: 2, sku: 'AUT-CLP-114', barcode: '8902345670065',
    name: 'Hydraulic Disc Brake Caliper Assembly', category: 'Automotive Bearings', uom: 'EA', unitPrice: 4650,
    weightKg: 3.4, lengthCm: 24, widthCm: 18, heightCm: 14, storageType: 'Ambient Selective',
    batchTracked: true, serialTracked: true, expiryTracked: false, minStock: 300, maxStock: 1800,
    onHandQty: 1120, availableQty: 940, reservedQty: 180, status: 'Active',
  },
  {
    productId: 7, organizationId: 1, clientId: 3, sku: 'RET-BLD-401', barcode: '8903456780072',
    name: 'Smart Countertop Blender 1200W', category: 'Consumer Products', uom: 'EA', unitPrice: 2890,
    weightKg: 2.9, lengthCm: 22, widthCm: 22, heightCm: 38, storageType: 'High-Velocity Pick',
    batchTracked: false, serialTracked: true, expiryTracked: false, minStock: 800, maxStock: 6000,
    onHandQty: 4210, availableQty: 3420, reservedQty: 790, status: 'Active',
  },
  {
    productId: 8, organizationId: 1, clientId: 3, sku: 'RET-KTL-210', barcode: '8903456780089',
    name: 'Insulated Steel Vacuum Kettle 1.5L', category: 'Consumer Products', uom: 'EA', unitPrice: 1290,
    weightKg: 1.1, lengthCm: 18, widthCm: 18, heightCm: 26, storageType: 'High-Velocity Pick',
    batchTracked: false, serialTracked: false, expiryTracked: false, minStock: 1500, maxStock: 9000,
    onHandQty: 1120, availableQty: 890, reservedQty: 230, status: 'Active',
  },
  {
    productId: 9, organizationId: 1, clientId: 4, sku: 'MED-DX-704', barcode: '8904567890096',
    name: 'Sterile Blood Glucose Reagent Kit (50s)', category: 'Diagnostic Devices', uom: 'BOX', unitPrice: 3850,
    weightKg: 0.32, lengthCm: 15, widthCm: 10, heightCm: 8, storageType: 'Temperature Controlled',
    batchTracked: true, serialTracked: false, expiryTracked: true, shelfLifeDays: 365, minStock: 400, maxStock: 2400,
    onHandQty: 1680, availableQty: 1480, reservedQty: 200, status: 'Active',
  },
  {
    productId: 10, organizationId: 1, clientId: 1, sku: 'ELC-OPT-301', barcode: '8901234560104',
    name: 'Industrial Fiber Optic Transceiver 10G', category: 'Industrial Sensors', uom: 'EA', unitPrice: 5400,
    weightKg: 0.08, lengthCm: 8, widthCm: 4, heightCm: 3, storageType: 'Temperature Controlled',
    batchTracked: true, serialTracked: true, expiryTracked: false, minStock: 350, maxStock: 2000,
    onHandQty: 280, availableQty: 190, reservedQty: 90, status: 'Active',
  },
];

export const PRODUCT_BATCHES: ProductBatch[] = [
  { batchId: 1, clientId: 1, productId: 1, sku: 'ELC-MCU-884', productName: '32-Bit ARM Industrial MCU Module', batchNumber: 'B-ALP-2610A', manufacturingDate: '2026-10-04', expiryDate: '2029-10-04', warehouseId: 1, binCode: 'ZA-A01-R02-S1', qty: 3200, status: 'Available' },
  { batchId: 2, clientId: 1, productId: 3, sku: 'ELC-SNS-902', productName: 'Optical Laser Distance Sensor IP67', batchNumber: 'B-ALP-2608C', manufacturingDate: '2026-08-12', expiryDate: '2027-02-15', warehouseId: 1, binCode: 'ZC-A01-R03-S2', qty: 420, status: 'Available' },
  { batchId: 3, clientId: 2, productId: 4, sku: 'AUT-BRG-6205', productName: 'Deep Groove Ball Bearing 6205-2RS', batchNumber: 'B-BET-2611X', manufacturingDate: '2026-11-01', expiryDate: '2031-11-01', warehouseId: 1, binCode: 'ZB-A02-R04-S1', qty: 14400, status: 'Available' },
  { batchId: 4, clientId: 2, productId: 4, sku: 'AUT-BRG-6205', productName: 'Deep Groove Ball Bearing 6205-2RS', batchNumber: 'B-BET-2609Q', manufacturingDate: '2026-09-18', expiryDate: '2031-09-18', warehouseId: 1, binCode: 'ZQ-A01-R01-S2', qty: 480, status: 'Quarantine' },
  { batchId: 5, clientId: 4, productId: 9, sku: 'MED-DX-704', productName: 'Sterile Blood Glucose Reagent Kit (50s)', batchNumber: 'B-DEL-2610R', manufacturingDate: '2026-10-20', expiryDate: '2027-01-20', warehouseId: 3, binCode: 'BA-A01-R01-S1', qty: 680, status: 'Reserved' },
  { batchId: 6, clientId: 1, productId: 2, sku: 'ELC-PWR-220', productName: '24V DIN-Rail Switching Power Supply', batchNumber: 'B-ALP-2612P', manufacturingDate: '2026-12-02', expiryDate: '2030-12-02', warehouseId: 1, binCode: 'ZA-A03-R01-S3', qty: 940, status: 'Available' },
];

export const PRODUCT_SERIALS: ProductSerial[] = [
  { serialId: 1, clientId: 1, productId: 1, sku: 'ELC-MCU-884', productName: '32-Bit ARM Industrial MCU Module', serialNumber: 'SN-ALP-884-009421', batchNumber: 'B-ALP-2610A', warehouseId: 1, binCode: 'ZA-A01-R02-S1', status: 'Available', lastMovement: '2026-12-23T14:22:00Z' },
  { serialId: 2, clientId: 1, productId: 1, sku: 'ELC-MCU-884', productName: '32-Bit ARM Industrial MCU Module', serialNumber: 'SN-ALP-884-009422', batchNumber: 'B-ALP-2610A', warehouseId: 1, binCode: 'ZA-A01-R02-S1', status: 'Allocated', lastMovement: '2026-12-24T08:15:00Z' },
  { serialId: 3, clientId: 1, productId: 3, sku: 'ELC-SNS-902', productName: 'Optical Laser Distance Sensor IP67', serialNumber: 'SN-ALP-902-004118', batchNumber: 'B-ALP-2608C', warehouseId: 1, binCode: 'ZC-A01-R03-S2', status: 'Picked', lastMovement: '2026-12-24T11:40:00Z' },
  { serialId: 4, clientId: 2, productId: 6, sku: 'AUT-CLP-114', productName: 'Hydraulic Disc Brake Caliper Assembly', serialNumber: 'SN-BET-114-018290', batchNumber: 'B-BET-2611C', warehouseId: 1, binCode: 'ZB-A03-R02-S1', status: 'Available', lastMovement: '2026-12-22T16:05:00Z' },
  { serialId: 5, clientId: 3, productId: 7, sku: 'RET-BLD-401', productName: 'Smart Countertop Blender 1200W', serialNumber: 'SN-GAM-401-051902', batchNumber: 'N/A', warehouseId: 2, binCode: 'MA-A02-R05-S2', status: 'Damaged', lastMovement: '2026-12-23T19:11:00Z' },
  { serialId: 6, clientId: 1, productId: 10, sku: 'ELC-OPT-301', productName: 'Industrial Fiber Optic Transceiver 10G', serialNumber: 'SN-ALP-301-002844', batchNumber: 'B-ALP-2611F', warehouseId: 1, binCode: 'ZC-A02-R01-S3', status: 'InTransit', lastMovement: '2026-12-24T13:02:00Z' },
];

export const PURCHASE_ORDERS: PurchaseOrder[] = [
  { purchaseOrderId: 1, organizationId: 1, clientId: 1, warehouseId: 1, poNumber: 'PO-2026-8812', supplierName: 'Texas Silicon Fab Pvt Ltd', poDate: '2026-12-18', expectedDate: '2026-12-24', lineCount: 4, orderedQty: 2400, receivedQty: 2400, totalValue: 3480000, status: 'Received' },
  { purchaseOrderId: 2, organizationId: 1, clientId: 2, warehouseId: 1, poNumber: 'PO-2026-8815', supplierName: 'SKF Precision Forgings', poDate: '2026-12-19', expectedDate: '2026-12-24', lineCount: 3, orderedQty: 8000, receivedQty: 5200, totalValue: 4120000, status: 'Partially Received' },
  { purchaseOrderId: 3, organizationId: 1, clientId: 1, warehouseId: 1, poNumber: 'PO-2026-8819', supplierName: 'Infineon APAC Supply', poDate: '2026-12-20', expectedDate: '2026-12-25', lineCount: 2, orderedQty: 1200, receivedQty: 0, totalValue: 6480000, status: 'ASN Created' },
  { purchaseOrderId: 4, organizationId: 1, clientId: 3, warehouseId: 2, poNumber: 'PO-2026-8824', supplierName: 'Apex Home Appliances', poDate: '2026-12-21', expectedDate: '2026-12-26', lineCount: 5, orderedQty: 3600, receivedQty: 0, totalValue: 5940000, status: 'Open' },
  { purchaseOrderId: 5, organizationId: 1, clientId: 4, warehouseId: 3, poNumber: 'PO-2026-8828', supplierName: 'Roche Diagnostics India', poDate: '2026-12-22', expectedDate: '2026-12-25', lineCount: 2, orderedQty: 800, receivedQty: 0, totalValue: 3080000, status: 'ASN Created' },
];

export const ASNS: AdvanceShipmentNotice[] = [
  { asnId: 1, purchaseOrderId: 1, poNumber: 'PO-2026-8812', asnNumber: 'ASN-2026-4418', clientId: 1, warehouseId: 1, carrier: 'BlueDart Surface', vehicleNumber: 'MH-14-HG-8821', expectedArrival: '2026-12-24T09:30:00Z', expectedQty: 2400, receivedQty: 2400, acceptedQty: 2380, rejectedQty: 20, pallets: 12, dockCode: 'D-01', status: 'QC Pending' },
  { asnId: 2, purchaseOrderId: 2, poNumber: 'PO-2026-8815', asnNumber: 'ASN-2026-4419', clientId: 2, warehouseId: 1, carrier: 'TCI Express', vehicleNumber: 'MH-12-PQ-3310', expectedArrival: '2026-12-24T11:00:00Z', expectedQty: 8000, receivedQty: 5200, acceptedQty: 5120, rejectedQty: 80, pallets: 20, dockCode: 'D-02', status: 'Unloading' },
  { asnId: 3, purchaseOrderId: 3, poNumber: 'PO-2026-8819', asnNumber: 'ASN-2026-4422', clientId: 1, warehouseId: 1, carrier: 'Delhivery Freight', vehicleNumber: 'GJ-05-BT-4120', expectedArrival: '2026-12-25T07:00:00Z', expectedQty: 1200, receivedQty: 0, acceptedQty: 0, rejectedQty: 0, pallets: 6, dockCode: 'D-03', status: 'In Transit' },
  { asnId: 4, purchaseOrderId: 5, poNumber: 'PO-2026-8828', asnNumber: 'ASN-2026-4425', clientId: 4, warehouseId: 3, carrier: 'Rivigo ColdChain', vehicleNumber: 'KA-01-MR-9901', expectedArrival: '2026-12-25T05:30:00Z', expectedQty: 800, receivedQty: 0, acceptedQty: 0, rejectedQty: 0, pallets: 4, dockCode: 'D-01', status: 'Scheduled' },
];

export const DOCK_APPOINTMENTS: DockAppointment[] = [
  { appointmentId: 1, warehouseId: 1, clientId: 1, dockCode: 'D-01', asnNumber: 'ASN-2026-4418', carrier: 'BlueDart Surface', vehicleNumber: 'MH-14-HG-8821', driverName: 'Ramesh Pawar', slotStart: '09:00', slotEnd: '11:00', direction: 'Inbound', status: 'Docking' },
  { appointmentId: 2, warehouseId: 1, clientId: 2, dockCode: 'D-02', asnNumber: 'ASN-2026-4419', carrier: 'TCI Express', vehicleNumber: 'MH-12-PQ-3310', driverName: 'Suresh Shinde', slotStart: '10:30', slotEnd: '13:00', direction: 'Inbound', status: 'Docking' },
  { appointmentId: 3, warehouseId: 1, clientId: 1, dockCode: 'D-03', asnNumber: 'ASN-2026-4422', carrier: 'Delhivery Freight', vehicleNumber: 'GJ-05-BT-4120', driverName: 'Imran Shaikh', slotStart: '14:00', slotEnd: '15:30', direction: 'Inbound', status: 'Scheduled' },
  { appointmentId: 4, warehouseId: 1, clientId: 1, dockCode: 'D-05', asnNumber: 'SHP-2026-9012', carrier: 'Safexpress', vehicleNumber: 'MH-43-BK-1094', driverName: 'Arjun Mane', slotStart: '11:00', slotEnd: '12:30', direction: 'Outbound', status: 'Docking' },
  { appointmentId: 5, warehouseId: 1, clientId: 2, dockCode: 'D-06', asnNumber: 'SHP-2026-9015', carrier: 'VRL Logistics', vehicleNumber: 'KA-01-AG-5540', driverName: 'Ganesh Rao', slotStart: '12:00', slotEnd: '14:00', direction: 'Outbound', status: 'Delayed' },
];

export const GOODS_RECEIPTS: GoodsReceipt[] = [
  { goodsReceiptId: 1, grnNumber: 'GRN-2026-5104', asnNumber: 'ASN-2026-4418', poNumber: 'PO-2026-8812', clientId: 1, warehouseId: 1, dockCode: 'D-01', vehicleNumber: 'MH-14-HG-8821', receiptDate: '2026-12-24T10:15:00Z', expectedQty: 2400, receivedQty: 2400, acceptedQty: 2380, rejectedQty: 20, pendingQty: 0, status: 'QC Pending' },
  { goodsReceiptId: 2, grnNumber: 'GRN-2026-5105', asnNumber: 'ASN-2026-4419', poNumber: 'PO-2026-8815', clientId: 2, warehouseId: 1, dockCode: 'D-02', vehicleNumber: 'MH-12-PQ-3310', receiptDate: '2026-12-24T11:45:00Z', expectedQty: 8000, receivedQty: 5200, acceptedQty: 5120, rejectedQty: 80, pendingQty: 2800, status: 'Discrepancy' },
  { goodsReceiptId: 3, grnNumber: 'GRN-2026-5101', asnNumber: 'ASN-2026-4412', poNumber: 'PO-2026-8798', clientId: 3, warehouseId: 2, dockCode: 'D-01', vehicleNumber: 'MH-04-JK-7722', receiptDate: '2026-12-23T16:20:00Z', expectedQty: 1800, receivedQty: 1800, acceptedQty: 1800, rejectedQty: 0, pendingQty: 0, status: 'Posted' },
  { goodsReceiptId: 4, grnNumber: 'GRN-2026-5102', asnNumber: 'ASN-2026-4415', poNumber: 'PO-2026-8804', clientId: 1, warehouseId: 1, dockCode: 'D-04', vehicleNumber: 'TN-09-CL-6612', receiptDate: '2026-12-23T19:05:00Z', expectedQty: 600, receivedQty: 600, acceptedQty: 594, rejectedQty: 6, pendingQty: 0, status: 'Posted' },
];

export const QC_INSPECTIONS: QCInspection[] = [
  {
    qcInspectionId: 1, inspectionNumber: 'QC-2026-2214', grnNumber: 'GRN-2026-5104', clientId: 1, warehouseId: 1,
    sku: 'ELC-MCU-884', productName: '32-Bit ARM Industrial MCU Module', batchNumber: 'B-ALP-2612M',
    sampleSize: 120, inspectedQty: 120, acceptedQty: 118, rejectedQty: 2, holdQty: 0,
    inspector: 'Deepak Patil', inspectionDate: '2026-12-24T10:50:00Z', status: 'Conditional',
    checklist: [
      { parameter: 'ESD Anti-Static Packaging Seal', spec: 'Intact / No puncture', measured: '118/120 intact', passed: true },
      { parameter: 'Pin Bent / Visual Inspection', spec: 'Zero bent pins', measured: '2 units bent', passed: false },
      { parameter: 'Label & Barcode Scan Grade', spec: 'ISO Grade ≥ B', measured: 'Grade A (98%)', passed: true },
      { parameter: 'Humidity Indicator Card', spec: '< 10% RH blue', measured: '5% RH', passed: true },
    ],
  },
  {
    qcInspectionId: 2, inspectionNumber: 'QC-2026-2215', grnNumber: 'GRN-2026-5105', clientId: 2, warehouseId: 1,
    sku: 'AUT-BRG-6205', productName: 'Deep Groove Ball Bearing 6205-2RS', batchNumber: 'B-BET-2612B',
    sampleSize: 200, inspectedQty: 160, acceptedQty: 152, rejectedQty: 0, holdQty: 8,
    inspector: 'Sneha Kale', inspectionDate: '2026-12-24T12:10:00Z', status: 'In Progress',
    checklist: [
      { parameter: 'Outer Diameter Tolerance', spec: '52.00 ± 0.015 mm', measured: '52.004 mm', passed: true },
      { parameter: 'Rust / Oxidation Check', spec: 'Zero surface rust', measured: '8 pcs slight tarnish', passed: false },
      { parameter: 'Grease Seal Retention', spec: '2RS double sealed', measured: 'Compliant', passed: true },
      { parameter: 'Carton Gross Weight', spec: '24.5 ± 0.3 kg', measured: '24.4 kg', passed: true },
    ],
  },
  {
    qcInspectionId: 3, inspectionNumber: 'QC-2026-2210', grnNumber: 'GRN-2026-5102', clientId: 1, warehouseId: 1,
    sku: 'ELC-SNS-902', productName: 'Optical Laser Distance Sensor IP67', batchNumber: 'B-ALP-2611L',
    sampleSize: 40, inspectedQty: 40, acceptedQty: 40, rejectedQty: 0, holdQty: 0,
    inspector: 'Deepak Patil', inspectionDate: '2026-12-23T19:40:00Z', status: 'Passed',
    checklist: [
      { parameter: 'Lens Optical Clarity', spec: 'No scratches', measured: 'Pass 40/40', passed: true },
      { parameter: 'Calibration Certificate', spec: 'Attached per lot', measured: 'Verified', passed: true },
      { parameter: 'Storage Temp Log', spec: '15–25°C transit', measured: '20.4°C avg', passed: true },
    ],
  },
];

export const QUARANTINE_ITEMS: QuarantineItem[] = [
  { id: 1, ncrNumber: 'NCR-2026-0412', clientId: 2, warehouseId: 1, sku: 'AUT-BRG-6205', productName: 'Deep Groove Ball Bearing 6205-2RS', batchNumber: 'B-BET-2609Q', binCode: 'ZQ-A01-R01-S2', qty: 480, reason: 'Surface oxidation detected on inner race', severity: 'Major', disposition: 'Return to Vendor', createdAt: '2026-12-22T09:15:00Z' },
  { id: 2, ncrNumber: 'NCR-2026-0415', clientId: 1, warehouseId: 1, sku: 'ELC-MCU-884', productName: '32-Bit ARM Industrial MCU Module', batchNumber: 'B-ALP-2612M', binCode: 'ZQ-A01-R02-S1', qty: 20, reason: 'ESD tray crushed; 2 bent pins in sample', severity: 'Minor', disposition: 'Pending Review', createdAt: '2026-12-24T11:02:00Z' },
  { id: 3, ncrNumber: 'NCR-2026-0418', clientId: 3, warehouseId: 2, sku: 'RET-BLD-401', productName: 'Smart Countertop Blender 1200W', batchNumber: 'N/A', binCode: 'ZQ-A02-R01-S1', qty: 14, reason: 'Transit carton water damage on pallet #4', severity: 'Critical', disposition: 'Scrap', createdAt: '2026-12-23T15:30:00Z' },
];

export const PUTAWAY_TASKS: PutawayTask[] = [
  {
    putawayTaskId: 1, taskNumber: 'PTW-2026-7710', grnNumber: 'GRN-2026-5104', clientId: 1, warehouseId: 1,
    sku: 'ELC-MCU-884', productName: '32-Bit ARM Industrial MCU Module', batchNumber: 'B-ALP-2612M', qty: 1180,
    sourceStagingBin: 'STG-IN-01', recommendedBin: 'ZA-A01-R03-S1',
    recommendationReason: 'High-velocity SKU matched to Zone A golden pick zone (92% empty, same client lane)',
    binCapacityPct: 14, strategy: 'Zone Velocity', assignedTo: 'Rahul Verma', priority: 'High', status: 'Pending',
  },
  {
    putawayTaskId: 2, taskNumber: 'PTW-2026-7711', grnNumber: 'GRN-2026-5104', clientId: 1, warehouseId: 1,
    sku: 'ELC-MCU-884', productName: '32-Bit ARM Industrial MCU Module', batchNumber: 'B-ALP-2612M', qty: 1200,
    sourceStagingBin: 'STG-IN-01', recommendedBin: 'ZA-A01-R04-S2',
    recommendationReason: 'Overflow pallet paired adjacent to primary bin to minimize travel distance',
    binCapacityPct: 8, strategy: 'Client Dedicated', assignedTo: 'AMR-04', priority: 'Medium', status: 'In Progress',
  },
  {
    putawayTaskId: 3, taskNumber: 'PTW-2026-7712', grnNumber: 'GRN-2026-5105', clientId: 2, warehouseId: 1,
    sku: 'AUT-BRG-6205', productName: 'Deep Groove Ball Bearing 6205-2RS', batchNumber: 'B-BET-2612B', qty: 2400,
    sourceStagingBin: 'STG-IN-02', recommendedBin: 'ZB-A02-R05-S1',
    recommendationReason: 'Heavy pallet (1,180 kg) routed to ground-level shelf rated 1,500 kg max',
    binCapacityPct: 0, strategy: 'Weight Balanced', assignedTo: 'Amit Kulkarni', priority: 'High', status: 'Assigned',
  },
  {
    putawayTaskId: 4, taskNumber: 'PTW-2026-7713', grnNumber: 'GRN-2026-5102', clientId: 1, warehouseId: 1,
    sku: 'ELC-SNS-902', productName: 'Optical Laser Distance Sensor IP67', batchNumber: 'B-ALP-2611L', qty: 240,
    sourceStagingBin: 'STG-IN-04', recommendedBin: 'ZC-A01-R02-S2',
    recommendationReason: 'Requires 16–20°C / 40% RH vault; FEFO lane sorted by expiry',
    binCapacityPct: 22, strategy: 'FEFO', assignedTo: 'Neha Sharma', priority: 'Critical', status: 'Pending',
  },
];

export const INVENTORY_BALANCES: InventoryBalance[] = [
  { inventoryBalanceId: 1, organizationId: 1, clientId: 1, warehouseId: 1, zoneCode: 'ZA', binCode: 'ZA-A01-R02-S1', productId: 1, sku: 'ELC-MCU-884', productName: '32-Bit ARM Industrial MCU Module', batchNumber: 'B-ALP-2610A', status: 'Available', onHandQty: 3200, reservedQty: 640, allocatedQty: 420, availableQty: 2140, unitValue: 1450, rowVersion: '0x0000A4F1', lastUpdated: '2026-12-24T12:14:00Z' },
  { inventoryBalanceId: 2, organizationId: 1, clientId: 1, warehouseId: 1, zoneCode: 'ZA', binCode: 'ZA-A03-R01-S3', productId: 2, sku: 'ELC-PWR-220', productName: '24V DIN-Rail Switching Power Supply', batchNumber: 'B-ALP-2612P', status: 'Available', onHandQty: 940, reservedQty: 180, allocatedQty: 120, availableQty: 640, unitValue: 3200, rowVersion: '0x0000A4F9', lastUpdated: '2026-12-24T11:32:00Z' },
  { inventoryBalanceId: 3, organizationId: 1, clientId: 1, warehouseId: 1, zoneCode: 'ZC', binCode: 'ZC-A01-R03-S2', productId: 3, sku: 'ELC-SNS-902', productName: 'Optical Laser Distance Sensor IP67', batchNumber: 'B-ALP-2608C', expiryDate: '2027-02-15', status: 'Reserved', onHandQty: 420, reservedQty: 130, allocatedQty: 90, availableQty: 200, unitValue: 8900, rowVersion: '0x0000A502', lastUpdated: '2026-12-24T10:55:00Z' },
  { inventoryBalanceId: 4, organizationId: 1, clientId: 2, warehouseId: 1, zoneCode: 'ZB', binCode: 'ZB-A02-R04-S1', productId: 4, sku: 'AUT-BRG-6205', productName: 'Deep Groove Ball Bearing 6205-2RS', batchNumber: 'B-BET-2611X', status: 'Available', onHandQty: 14400, reservedQty: 2400, allocatedQty: 1800, availableQty: 10200, unitValue: 480, rowVersion: '0x0000A510', lastUpdated: '2026-12-24T12:04:00Z' },
  { inventoryBalanceId: 5, organizationId: 1, clientId: 2, warehouseId: 1, zoneCode: 'ZQ', binCode: 'ZQ-A01-R01-S2', productId: 4, sku: 'AUT-BRG-6205', productName: 'Deep Groove Ball Bearing 6205-2RS', batchNumber: 'B-BET-2609Q', status: 'Quarantine', onHandQty: 480, reservedQty: 0, allocatedQty: 0, availableQty: 0, unitValue: 480, rowVersion: '0x0000A518', lastUpdated: '2026-12-22T09:15:00Z' },
  { inventoryBalanceId: 6, organizationId: 1, clientId: 2, warehouseId: 1, zoneCode: 'ZB', binCode: 'ZB-A04-R02-S2', productId: 5, sku: 'AUT-BRG-6308', productName: 'Tapered Roller Bearing 6308-ZZ', batchNumber: 'B-BET-2610T', status: 'Allocated', onHandQty: 5400, reservedQty: 920, allocatedQty: 680, availableQty: 3800, unitValue: 1240, rowVersion: '0x0000A521', lastUpdated: '2026-12-24T11:48:00Z' },
  { inventoryBalanceId: 7, organizationId: 1, clientId: 2, warehouseId: 1, zoneCode: 'ZB', binCode: 'ZB-A03-R02-S1', productId: 6, sku: 'AUT-CLP-114', productName: 'Hydraulic Disc Brake Caliper Assembly', batchNumber: 'B-BET-2611C', status: 'Picked', onHandQty: 640, reservedQty: 180, allocatedQty: 140, availableQty: 320, unitValue: 4650, rowVersion: '0x0000A527', lastUpdated: '2026-12-24T12:20:00Z' },
  { inventoryBalanceId: 8, organizationId: 1, clientId: 3, warehouseId: 2, zoneCode: 'MA', binCode: 'MA-A02-R05-S2', productId: 7, sku: 'RET-BLD-401', productName: 'Smart Countertop Blender 1200W', batchNumber: 'N/A', status: 'Available', onHandQty: 2150, reservedQty: 420, allocatedQty: 310, availableQty: 1420, unitValue: 2890, rowVersion: '0x0000A530', lastUpdated: '2026-12-24T10:12:00Z' },
  { inventoryBalanceId: 9, organizationId: 1, clientId: 3, warehouseId: 2, zoneCode: 'MA', binCode: 'MA-A01-R03-S1', productId: 8, sku: 'RET-KTL-210', productName: 'Insulated Steel Vacuum Kettle 1.5L', batchNumber: 'N/A', status: 'Blocked', onHandQty: 320, reservedQty: 0, allocatedQty: 0, availableQty: 0, unitValue: 1290, rowVersion: '0x0000A539', lastUpdated: '2026-12-23T18:00:00Z' },
  { inventoryBalanceId: 10, organizationId: 1, clientId: 4, warehouseId: 3, zoneCode: 'BA', binCode: 'BA-A01-R01-S1', productId: 9, sku: 'MED-DX-704', productName: 'Sterile Blood Glucose Reagent Kit (50s)', batchNumber: 'B-DEL-2610R', expiryDate: '2027-01-20', status: 'Available', onHandQty: 1680, reservedQty: 200, allocatedQty: 140, availableQty: 1340, unitValue: 3850, rowVersion: '0x0000A544', lastUpdated: '2026-12-24T09:42:00Z' },
  { inventoryBalanceId: 11, organizationId: 1, clientId: 1, warehouseId: 1, zoneCode: 'ZC', binCode: 'ZC-A02-R01-S3', productId: 10, sku: 'ELC-OPT-301', productName: 'Industrial Fiber Optic Transceiver 10G', batchNumber: 'B-ALP-2611F', status: 'InTransit', onHandQty: 280, reservedQty: 90, allocatedQty: 60, availableQty: 130, unitValue: 5400, rowVersion: '0x0000A550', lastUpdated: '2026-12-24T12:08:00Z' },
  { inventoryBalanceId: 12, organizationId: 1, clientId: 3, warehouseId: 2, zoneCode: 'MA', binCode: 'MA-A04-R01-S1', productId: 7, sku: 'RET-BLD-401', productName: 'Smart Countertop Blender 1200W', batchNumber: 'N/A', status: 'Damaged', onHandQty: 14, reservedQty: 0, allocatedQty: 0, availableQty: 0, unitValue: 2890, rowVersion: '0x0000A559', lastUpdated: '2026-12-23T15:30:00Z' },
];

export const STOCK_LEDGER: StockLedgerEntry[] = [
  { transactionId: 90421, timestamp: '2026-12-24T12:18:00Z', clientId: 1, warehouseId: 1, sku: 'ELC-MCU-884', productName: '32-Bit ARM Industrial MCU Module', batchNumber: 'B-ALP-2610A', transactionType: 'Pick', referenceType: 'PickTask', referenceNumber: 'PCK-2026-3410', sourceBin: 'ZA-A01-R02-S1', destinationBin: 'PACK-STN-02', qtyChange: -120, balanceAfter: 3200, performedBy: 'Rahul Verma' },
  { transactionId: 90420, timestamp: '2026-12-24T11:45:00Z', clientId: 2, warehouseId: 1, sku: 'AUT-BRG-6205', productName: 'Deep Groove Ball Bearing 6205-2RS', batchNumber: 'B-BET-2612B', transactionType: 'GRN Receipt', referenceType: 'GoodsReceipt', referenceNumber: 'GRN-2026-5105', sourceBin: 'DOCK-D02', destinationBin: 'STG-IN-02', qtyChange: 5200, balanceAfter: 19600, performedBy: 'Amit Kulkarni' },
  { transactionId: 90419, timestamp: '2026-12-24T11:02:00Z', clientId: 1, warehouseId: 1, sku: 'ELC-MCU-884', productName: '32-Bit ARM Industrial MCU Module', batchNumber: 'B-ALP-2612M', transactionType: 'QC Hold', referenceType: 'QCInspection', referenceNumber: 'QC-2026-2214', sourceBin: 'STG-IN-01', destinationBin: 'ZQ-A01-R02-S1', qtyChange: -20, balanceAfter: 2380, performedBy: 'Deepak Patil' },
  { transactionId: 90418, timestamp: '2026-12-24T10:30:00Z', clientId: 1, warehouseId: 1, sku: 'ELC-PWR-220', productName: '24V DIN-Rail Switching Power Supply', batchNumber: 'B-ALP-2612P', transactionType: 'Putaway', referenceType: 'PutawayTask', referenceNumber: 'PTW-2026-7704', sourceBin: 'STG-IN-01', destinationBin: 'ZA-A03-R01-S3', qtyChange: 480, balanceAfter: 940, performedBy: 'AMR-02' },
  { transactionId: 90417, timestamp: '2026-12-24T09:50:00Z', clientId: 2, warehouseId: 1, sku: 'AUT-BRG-6308', productName: 'Tapered Roller Bearing 6308-ZZ', batchNumber: 'B-BET-2610T', transactionType: 'Replenishment', referenceType: 'ReplenishTask', referenceNumber: 'RPL-2026-1190', sourceBin: 'ZB-A04-R02-S2', destinationBin: 'ZB-A01-R01-S1', qtyChange: 300, balanceAfter: 5400, performedBy: 'FL-03' },
  { transactionId: 90416, timestamp: '2026-12-24T08:40:00Z', clientId: 3, warehouseId: 2, sku: 'RET-BLD-401', productName: 'Smart Countertop Blender 1200W', batchNumber: 'N/A', transactionType: 'Return Restock', referenceType: 'ReturnOrder', referenceNumber: 'RMA-2026-0812', sourceBin: 'RET-STG-01', destinationBin: 'MA-A02-R05-S2', qtyChange: 18, balanceAfter: 2150, performedBy: 'Kiran Bhosale' },
];

export const REPLENISHMENT_RULES: ReplenishmentRule[] = [
  { ruleId: 1, clientId: 1, warehouseId: 1, sku: 'ELC-MCU-884', productName: '32-Bit ARM Industrial MCU Module', pickBin: 'ZA-A01-R02-S1', reserveBin: 'ZD-A01-R02-S1', minQty: 600, maxQty: 2400, currentPickQty: 420, reserveQty: 3200, triggerStatus: 'Critical', autoTrigger: true },
  { ruleId: 2, clientId: 2, warehouseId: 1, sku: 'AUT-BRG-6205', productName: 'Deep Groove Ball Bearing 6205-2RS', pickBin: 'ZB-A01-R01-S1', reserveBin: 'ZB-A04-R06-S2', minQty: 1500, maxQty: 6000, currentPickQty: 1620, reserveQty: 14400, triggerStatus: 'Reorder', autoTrigger: true },
  { ruleId: 3, clientId: 3, warehouseId: 2, sku: 'RET-KTL-210', productName: 'Insulated Steel Vacuum Kettle 1.5L', pickBin: 'MA-A01-R02-S1', reserveBin: 'MA-A06-R04-S1', minQty: 400, maxQty: 1600, currentPickQty: 210, reserveQty: 890, triggerStatus: 'Critical', autoTrigger: true },
  { ruleId: 4, clientId: 1, warehouseId: 1, sku: 'ELC-PWR-220', productName: '24V DIN-Rail Switching Power Supply', pickBin: 'ZA-A03-R01-S3', reserveBin: 'ZD-A02-R01-S1', minQty: 250, maxQty: 1000, currentPickQty: 640, reserveQty: 1200, triggerStatus: 'Healthy', autoTrigger: false },
];

export const SALES_ORDERS: SalesOrder[] = [
  {
    salesOrderId: 1, organizationId: 1, clientId: 1, warehouseId: 1, orderNumber: 'SO-2026-9841',
    customerName: 'Siemens Automation Pune', destinationCity: 'Pune', orderDate: '2026-12-24T06:30:00Z',
    slaCutoff: '2026-12-24T16:00:00Z', priority: 'Critical', channel: 'B2B ERP',
    lineCount: 2, orderedQty: 320, allocatedQty: 320, pickedQty: 200, packedQty: 0, orderValue: 1320000, status: 'Picking',
    items: [
      { sku: 'ELC-MCU-884', productName: '32-Bit ARM Industrial MCU Module', orderedQty: 200, allocatedQty: 200, pickedQty: 200, binCode: 'ZA-A01-R02-S1', unitPrice: 1450 },
      { sku: 'ELC-SNS-902', productName: 'Optical Laser Distance Sensor IP67', orderedQty: 120, allocatedQty: 120, pickedQty: 0, binCode: 'ZC-A01-R03-S2', unitPrice: 8900 },
    ],
  },
  {
    salesOrderId: 2, organizationId: 1, clientId: 2, warehouseId: 1, orderNumber: 'SO-2026-9842',
    customerName: 'Tata Motors Assembly Plant', destinationCity: 'Pimpri', orderDate: '2026-12-24T07:10:00Z',
    slaCutoff: '2026-12-24T18:00:00Z', priority: 'High', channel: 'B2B ERP',
    lineCount: 2, orderedQty: 1400, allocatedQty: 1400, pickedQty: 1400, packedQty: 1400, orderValue: 1288000, status: 'Ready to Ship',
    items: [
      { sku: 'AUT-BRG-6205', productName: 'Deep Groove Ball Bearing 6205-2RS', orderedQty: 1000, allocatedQty: 1000, pickedQty: 1000, binCode: 'ZB-A02-R04-S1', unitPrice: 480 },
      { sku: 'AUT-BRG-6308', productName: 'Tapered Roller Bearing 6308-ZZ', orderedQty: 400, allocatedQty: 400, pickedQty: 400, binCode: 'ZB-A04-R02-S2', unitPrice: 1240 },
    ],
  },
  {
    salesOrderId: 3, organizationId: 1, clientId: 3, warehouseId: 2, orderNumber: 'SO-2026-9845',
    customerName: 'Croma Flagship Depot', destinationCity: 'Mumbai', orderDate: '2026-12-24T08:05:00Z',
    slaCutoff: '2026-12-24T15:00:00Z', priority: 'High', channel: 'Distributor Portal',
    lineCount: 2, orderedQty: 450, allocatedQty: 310, pickedQty: 0, packedQty: 0, orderValue: 1092500, status: 'Partially Allocated',
    items: [
      { sku: 'RET-BLD-401', productName: 'Smart Countertop Blender 1200W', orderedQty: 250, allocatedQty: 250, pickedQty: 0, binCode: 'MA-A02-R05-S2', unitPrice: 2890 },
      { sku: 'RET-KTL-210', productName: 'Insulated Steel Vacuum Kettle 1.5L', orderedQty: 200, allocatedQty: 60, pickedQty: 0, binCode: 'MA-A01-R03-S1', unitPrice: 1290 },
    ],
  },
  {
    salesOrderId: 4, organizationId: 1, clientId: 1, warehouseId: 1, orderNumber: 'SO-2026-9848',
    customerName: 'ABB Robotics Bengaluru', destinationCity: 'Bengaluru', orderDate: '2026-12-24T09:00:00Z',
    slaCutoff: '2026-12-25T10:00:00Z', priority: 'Medium', channel: 'Dealer API',
    lineCount: 1, orderedQty: 180, allocatedQty: 0, pickedQty: 0, packedQty: 0, orderValue: 972000, status: 'Shortage',
    items: [
      { sku: 'ELC-OPT-301', productName: 'Industrial Fiber Optic Transceiver 10G', orderedQty: 180, allocatedQty: 0, pickedQty: 0, binCode: 'ZC-A02-R01-S3', unitPrice: 5400 },
    ],
  },
  {
    salesOrderId: 5, organizationId: 1, clientId: 2, warehouseId: 1, orderNumber: 'SO-2026-9850',
    customerName: 'Mahindra EV Powertrain', destinationCity: 'Nashik', orderDate: '2026-12-24T09:40:00Z',
    slaCutoff: '2026-12-24T20:00:00Z', priority: 'High', channel: 'B2B ERP',
    lineCount: 1, orderedQty: 80, allocatedQty: 80, pickedQty: 0, packedQty: 0, orderValue: 372000, status: 'Allocated',
    items: [
      { sku: 'AUT-CLP-114', productName: 'Hydraulic Disc Brake Caliper Assembly', orderedQty: 80, allocatedQty: 80, pickedQty: 0, binCode: 'ZB-A03-R02-S1', unitPrice: 4650 },
    ],
  },
  {
    salesOrderId: 6, organizationId: 1, clientId: 4, warehouseId: 3, orderNumber: 'SO-2026-9852',
    customerName: 'Manipal Hospitals Central Lab', destinationCity: 'Bengaluru', orderDate: '2026-12-24T10:15:00Z',
    slaCutoff: '2026-12-24T14:30:00Z', priority: 'Critical', channel: 'B2B ERP',
    lineCount: 1, orderedQty: 120, allocatedQty: 120, pickedQty: 120, packedQty: 120, orderValue: 462000, status: 'Dispatched',
    items: [
      { sku: 'MED-DX-704', productName: 'Sterile Blood Glucose Reagent Kit (50s)', orderedQty: 120, allocatedQty: 120, pickedQty: 120, binCode: 'BA-A01-R01-S1', unitPrice: 3850 },
    ],
  },
];

export const PICKING_WAVES: PickingWave[] = [
  { pickingWaveId: 1, waveNumber: 'WV-2026-1042', warehouseId: 1, clientId: 1, strategy: 'Zone Picking', orderCount: 8, orderNumbers: ['SO-2026-9841', 'SO-2026-9839', 'SO-2026-9836'], totalLines: 24, totalUnits: 1420, pickedUnits: 980, estimatedMinutes: 42, assignedOperators: 4, priority: 'Critical', scheduledAt: '2026-12-24T11:00:00Z', status: 'In Progress' },
  { pickingWaveId: 2, waveNumber: 'WV-2026-1043', warehouseId: 1, clientId: 2, strategy: 'Batch Picking', orderCount: 12, orderNumbers: ['SO-2026-9842', 'SO-2026-9850'], totalLines: 38, totalUnits: 4800, pickedUnits: 4800, estimatedMinutes: 65, assignedOperators: 6, priority: 'High', scheduledAt: '2026-12-24T09:00:00Z', status: 'Completed' },
  { pickingWaveId: 3, waveNumber: 'WV-2026-1044', warehouseId: 2, clientId: 3, strategy: 'Wave Picking', orderCount: 18, orderNumbers: ['SO-2026-9845'], totalLines: 52, totalUnits: 2140, pickedUnits: 0, estimatedMinutes: 74, assignedOperators: 5, priority: 'Medium', scheduledAt: '2026-12-24T14:00:00Z', status: 'Draft' },
];

export const PICK_TASKS: PickTask[] = [
  { pickTaskId: 1, taskNumber: 'PCK-2026-3410', waveNumber: 'WV-2026-1042', orderNumber: 'SO-2026-9841', clientId: 1, warehouseId: 1, sku: 'ELC-MCU-884', productName: '32-Bit ARM Industrial MCU Module', barcode: '8901234560012', sourceBin: 'ZA-A01-R02-S1', requiredQty: 200, pickedQty: 200, shortQty: 0, assignedOperator: 'Rahul Verma', zoneCode: 'ZA', priority: 'Critical', status: 'Picked' },
  { pickTaskId: 2, taskNumber: 'PCK-2026-3411', waveNumber: 'WV-2026-1042', orderNumber: 'SO-2026-9841', clientId: 1, warehouseId: 1, sku: 'ELC-SNS-902', productName: 'Optical Laser Distance Sensor IP67', barcode: '8901234560036', sourceBin: 'ZC-A01-R03-S2', requiredQty: 120, pickedQty: 0, shortQty: 0, assignedOperator: 'Neha Sharma', zoneCode: 'ZC', priority: 'Critical', status: 'In Progress' },
  { pickTaskId: 3, taskNumber: 'PCK-2026-3412', waveNumber: 'WV-2026-1043', orderNumber: 'SO-2026-9850', clientId: 2, warehouseId: 1, sku: 'AUT-CLP-114', productName: 'Hydraulic Disc Brake Caliper Assembly', barcode: '8902345670065', sourceBin: 'ZB-A03-R02-S1', requiredQty: 80, pickedQty: 0, shortQty: 0, assignedOperator: 'Amit Kulkarni', zoneCode: 'ZB', priority: 'High', status: 'Assigned' },
  { pickTaskId: 4, taskNumber: 'PCK-2026-3413', waveNumber: 'WV-2026-1044', orderNumber: 'SO-2026-9845', clientId: 3, warehouseId: 2, sku: 'RET-KTL-210', productName: 'Insulated Steel Vacuum Kettle 1.5L', barcode: '8903456780089', sourceBin: 'MA-A01-R03-S1', requiredQty: 200, pickedQty: 60, shortQty: 140, assignedOperator: 'Kiran Bhosale', zoneCode: 'MA', priority: 'High', status: 'Short Picked' },
];

export const PACKING_ORDERS: PackingOrder[] = [
  { packingOrderId: 1, packNumber: 'PKO-2026-6601', orderNumber: 'SO-2026-9842', clientId: 2, warehouseId: 1, stationCode: 'PACK-STN-01', operator: 'Pooja Sawant', itemCount: 1400, cartonCount: 12, suggestedCarton: '60×40×40 Heavy 5-Ply', weightKg: 378, status: 'Labeled' },
  { packingOrderId: 2, packNumber: 'PKO-2026-6602', orderNumber: 'SO-2026-9841', clientId: 1, warehouseId: 1, stationCode: 'PACK-STN-02', operator: 'Rohan More', itemCount: 200, cartonCount: 2, suggestedCarton: '45×30×25 ESD Box', weightKg: 29.4, status: 'Packing' },
  { packingOrderId: 3, packNumber: 'PKO-2026-6603', orderNumber: 'SO-2026-9850', clientId: 2, warehouseId: 1, stationCode: 'PACK-STN-03', operator: 'Unassigned', itemCount: 80, cartonCount: 8, suggestedCarton: '50×40×35 Reinforced', weightKg: 274, status: 'Queued' },
];

export const SHIPMENTS: Shipment[] = [
  {
    shipmentId: 1, shipmentNumber: 'SHP-2026-9012', manifestNumber: 'MNF-2026-308', orderNumber: 'SO-2026-9842',
    clientId: 2, warehouseId: 1, carrier: 'Safexpress', awbNumber: 'SFX8840129384', vehicleNumber: 'MH-43-BK-1094',
    dockCode: 'D-05', cartons: 12, weightKg: 378, destination: 'Tata Motors, Pimpri-Chinchwad',
    dispatchTime: '2026-12-24T12:10:00Z', eta: '2026-12-24T14:30:00Z', status: 'Loading',
    trackingEvents: [
      { timestamp: '10:40', location: 'WH-PNQ-01', event: 'Packing verified & labels printed', done: true },
      { timestamp: '11:25', location: 'Dock D-05', event: 'Manifest MNF-2026-308 assigned', done: true },
      { timestamp: '12:10', location: 'Dock D-05', event: 'Loading cartons into MH-43-BK-1094', done: true },
      { timestamp: '12:45', location: 'Main Gate', event: 'Gate-out & e-Way Bill validation', done: false },
      { timestamp: '14:30', location: 'Pimpri Plant', event: 'Proof of Delivery', done: false },
    ],
  },
  {
    shipmentId: 2, shipmentNumber: 'SHP-2026-9015', manifestNumber: 'MNF-2026-309', orderNumber: 'SO-2026-9839',
    clientId: 1, warehouseId: 1, carrier: 'VRL Logistics', awbNumber: 'VRL7719203841', vehicleNumber: 'KA-01-AG-5540',
    dockCode: 'D-06', cartons: 6, weightKg: 84, destination: 'Bosch Electronics, Nashik',
    dispatchTime: '2026-12-24T09:15:00Z', eta: '2026-12-24T19:00:00Z', status: 'In Transit',
    trackingEvents: [
      { timestamp: '08:10', location: 'WH-PNQ-01', event: 'Shipment manifested', done: true },
      { timestamp: '09:15', location: 'Dock D-06', event: 'Dispatched & gate-out scanned', done: true },
      { timestamp: '11:50', location: 'Chakan Toll', event: 'In transit NH-60', done: true },
      { timestamp: '19:00', location: 'Nashik Hub', event: 'Scheduled delivery', done: false },
    ],
  },
  {
    shipmentId: 3, shipmentNumber: 'SHP-2026-9019', manifestNumber: 'MNF-2026-310', orderNumber: 'SO-2026-9852',
    clientId: 4, warehouseId: 3, carrier: 'BlueDart Air', awbNumber: 'BDT5510293842', vehicleNumber: 'KA-03-EL-2190',
    dockCode: 'D-01', cartons: 3, weightKg: 38.4, destination: 'Manipal Hospitals, Bengaluru',
    dispatchTime: '2026-12-24T11:20:00Z', eta: '2026-12-24T14:00:00Z', status: 'Delivered',
    trackingEvents: [
      { timestamp: '10:55', location: 'WH-BLR-03', event: 'Cold-chain seal verified (4.2°C)', done: true },
      { timestamp: '11:20', location: 'Dock D-01', event: 'Dispatched via reefer van', done: true },
      { timestamp: '13:48', location: 'Manipal Central Lab', event: 'Delivered & signed', done: true },
    ],
  },
];

export const RETURN_ORDERS: ReturnOrder[] = [
  { returnId: 1, rmaNumber: 'RMA-2026-0812', originalOrderNumber: 'SO-2026-9614', clientId: 3, warehouseId: 2, customerName: 'Reliance Digital Thane', sku: 'RET-BLD-401', productName: 'Smart Countertop Blender 1200W', returnQty: 18, reason: 'Excess stock return (sealed)', disposition: 'Restock', status: 'Closed', receivedDate: '2026-12-23' },
  { returnId: 2, rmaNumber: 'RMA-2026-0815', originalOrderNumber: 'SO-2026-9702', clientId: 1, warehouseId: 1, customerName: 'L&T Automation', sku: 'ELC-PWR-220', productName: '24V DIN-Rail Switching Power Supply', returnQty: 6, reason: 'Intermittent voltage fault', disposition: 'Repair', status: 'Inspecting', receivedDate: '2026-12-24' },
  { returnId: 3, rmaNumber: 'RMA-2026-0818', originalOrderNumber: 'SO-2026-9744', clientId: 2, warehouseId: 1, customerName: 'Bharat Forge Ancillary', sku: 'AUT-CLP-114', productName: 'Hydraulic Disc Brake Caliper Assembly', returnQty: 3, reason: 'Wrong part number ordered', disposition: 'Pending', status: 'Authorized', receivedDate: '2026-12-24' },
];

export const EQUIPMENT: WarehouseEquipment[] = [
  { equipmentId: 1, warehouseId: 1, equipmentCode: 'AMR-01', name: 'LocusBot Alpha 01', equipmentType: 'AMR', status: 'Active', batteryPct: 84, currentZone: 'ZA', activeTask: 'PCK-2026-3410', utilizationPct: 91, healthStatus: 'Healthy', lastHeartbeat: '2s ago', position: { x: 24, y: 34 } },
  { equipmentId: 2, warehouseId: 1, equipmentCode: 'AMR-02', name: 'LocusBot Alpha 02', equipmentType: 'AMR', status: 'Active', batteryPct: 68, currentZone: 'ZC', activeTask: 'PTW-2026-7713', utilizationPct: 87, healthStatus: 'Healthy', lastHeartbeat: '1s ago', position: { x: 64, y: 28 } },
  { equipmentId: 3, warehouseId: 1, equipmentCode: 'AMR-04', name: 'Geek+ P800 Carrier', equipmentType: 'AMR', status: 'Active', batteryPct: 72, currentZone: 'ZA', activeTask: 'PTW-2026-7711', utilizationPct: 83, healthStatus: 'Healthy', lastHeartbeat: '3s ago', position: { x: 38, y: 60 } },
  { equipmentId: 4, warehouseId: 1, equipmentCode: 'FL-03', name: 'Jungheinrich EFG 220', equipmentType: 'Forklift', status: 'Active', batteryPct: 54, currentZone: 'ZB', activeTask: 'RPL-2026-1190', utilizationPct: 79, healthStatus: 'Healthy', lastHeartbeat: '4s ago', position: { x: 52, y: 74 } },
  { equipmentId: 5, warehouseId: 1, equipmentCode: 'RT-01', name: 'Crown ESR Reach Truck', equipmentType: 'Reach Truck', status: 'Charging', batteryPct: 24, currentZone: 'CHG-BAY', utilizationPct: 62, healthStatus: 'Warning', lastHeartbeat: '6s ago', position: { x: 14, y: 80 } },
  { equipmentId: 6, warehouseId: 1, equipmentCode: 'ASRS-01', name: 'Mini-Load Crane Bay A', equipmentType: 'AS/RS', status: 'Active', currentZone: 'ZC', activeTask: 'STORE-9910', utilizationPct: 94, healthStatus: 'Healthy', lastHeartbeat: '1s ago', position: { x: 78, y: 42 } },
  { equipmentId: 7, warehouseId: 1, equipmentCode: 'CNV-02', name: 'Outbound Sorter Loop B', equipmentType: 'Conveyor', status: 'Fault', currentZone: 'PACK', activeTask: 'HALTED — Photo-eye jam', utilizationPct: 48, healthStatus: 'Critical', lastHeartbeat: '18s ago', position: { x: 84, y: 72 } },
  { equipmentId: 8, warehouseId: 2, equipmentCode: 'SCN-14', name: 'Zebra MC9300 #14', equipmentType: 'Scanner', status: 'Active', batteryPct: 92, currentZone: 'MA', activeTask: 'PCK-2026-3413', utilizationPct: 88, healthStatus: 'Healthy', lastHeartbeat: '2s ago', position: { x: 40, y: 40 } },
];

export const EQUIPMENT_COMMANDS: EquipmentCommand[] = [
  { commandId: 1, equipmentCode: 'AMR-02', commandType: 'MOVE_TO_BIN', payload: '{"target":"ZC-A01-R02-S2","speed":1.4}', status: 'Executing', issuedAt: '12:22:18', responseMs: 42 },
  { commandId: 2, equipmentCode: 'FL-03', commandType: 'PICK_PALLET', payload: '{"bin":"ZB-A04-R02-S2","lpn":"PLT-88291"}', status: 'Acknowledged', issuedAt: '12:20:04', responseMs: 68 },
  { commandId: 3, equipmentCode: 'ASRS-01', commandType: 'DROP_STAGING', payload: '{"chute":"OUT-04","tote":"TOTE-4410"}', status: 'Completed', issuedAt: '12:18:45', responseMs: 29 },
  { commandId: 4, equipmentCode: 'CNV-02', commandType: 'CONVEY_ROUTE', payload: '{"divert":"DOCK-05","parcel":"CTN-99201"}', status: 'Failed', issuedAt: '12:16:12', responseMs: 1204 },
  { commandId: 5, equipmentCode: 'RT-01', commandType: 'RETURN_CHARGE', payload: '{"dock":"CHG-BAY-02"}', status: 'Completed', issuedAt: '12:10:00', responseMs: 55 },
];

export const AUTOMATION_RULES: AutomationRule[] = [
  {
    automationRuleId: 1, organizationId: 1, ruleName: 'GRN-to-QC Auto Gate',
    eventName: 'GoodsReceipt.Posted',
    description: 'Routes incoming batch-tracked or high-value SKUs to Quality Control before releasing putaway tasks.',
    conditions: ['SKU.BatchTracked == true', 'OR LineValue > ₹1,00,000'],
    actions: ['CreateTask(QC_INSPECTION)', 'SetInventoryStatus(Quarantine)', 'NotifyRole(QC_Inspector)'],
    executions24h: 48, successRate: 100, avgLatencyMs: 142, isActive: true, lastTriggered: '12 mins ago',
  },
  {
    automationRuleId: 2, organizationId: 1, ruleName: 'QC Pass Auto Putaway Dispatch',
    eventName: 'QCInspection.Accepted',
    description: 'Recommends optimal bin via Zone Velocity / FEFO and dispatches AMR or operator putaway task.',
    conditions: ['AcceptedQty > 0', 'Disposition == RELEASE'],
    actions: ['CalculateRecommendedBin()', 'CreateTask(PUTAWAY)', 'EmitEquipmentCommand(AMR)'],
    executions24h: 44, successRate: 97.7, avgLatencyMs: 215, isActive: true, lastTriggered: '18 mins ago',
  },
  {
    automationRuleId: 3, organizationId: 1, ruleName: 'Low Pick-Face Auto Replenishment',
    eventName: 'InventoryBalance.ThresholdBreached',
    description: 'Generates reserve-to-pick transfer task whenever forward pick bin falls below configured MinQty.',
    conditions: ['Zone.Type == HIGH_VELOCITY_PICK', 'AvailableQty < Rule.MinQty'],
    actions: ['LocateReserveBin(FEFO)', 'CreateTask(REPLENISHMENT, Priority=High)'],
    executions24h: 29, successRate: 100, avgLatencyMs: 96, isActive: true, lastTriggered: '26 mins ago',
  },
  {
    automationRuleId: 4, organizationId: 1, ruleName: 'SLA Cutoff Escalation',
    eventName: 'SalesOrder.SlaApproaching',
    description: 'Elevates order priority and alerts shift lead when unpicked orders are within 90 minutes of dispatch cutoff.',
    conditions: ['MinutesToCutoff <= 90', 'OrderStatus NOT IN (Ready, Dispatched)'],
    actions: ['ElevatePriority(Critical)', 'PublishOutbox(SLA_ALERT)', 'NotifyRole(Warehouse_Manager)'],
    executions24h: 12, successRate: 100, avgLatencyMs: 74, isActive: true, lastTriggered: '6 mins ago',
  },
  {
    automationRuleId: 5, organizationId: 1, ruleName: 'Damaged Stock Auto NCR',
    eventName: 'Inventory.StatusChangedToDamaged',
    description: 'Locks bin inventory, generates Non-Conformance Report, and triggers client notification webhook.',
    conditions: ['NewStatus IN (Damaged, Quarantine)', 'Qty >= 5'],
    actions: ['CreateNCR()', 'TriggerWebhook(ERP_QUALITY_HOLD)'],
    executions24h: 6, successRate: 83.3, avgLatencyMs: 380, isActive: false, lastTriggered: '2 hours ago',
  },
];

export const WAREHOUSE_TASKS: WarehouseTask[] = [
  { warehouseTaskId: 1, taskNumber: 'TSK-2026-8801', clientId: 1, warehouseId: 1, taskType: 'QC Inspection', referenceDoc: 'GRN-2026-5104', priority: 'High', assignedTo: 'Deepak Patil', dueAt: '12:45', status: 'In Progress' },
  { warehouseTaskId: 2, taskNumber: 'TSK-2026-8802', clientId: 1, warehouseId: 1, taskType: 'Putaway', referenceDoc: 'PTW-2026-7710', priority: 'High', assignedTo: 'AMR-04', dependencyTask: 'TSK-2026-8801', dueAt: '13:30', status: 'Blocked' },
  { warehouseTaskId: 3, taskNumber: 'TSK-2026-8803', clientId: 1, warehouseId: 1, taskType: 'Picking', referenceDoc: 'WV-2026-1042', priority: 'Critical', assignedTo: 'Neha Sharma', dueAt: '13:15', status: 'In Progress' },
  { warehouseTaskId: 4, taskNumber: 'TSK-2026-8804', clientId: 2, warehouseId: 1, taskType: 'Replenishment', referenceDoc: 'RPL-2026-1190', priority: 'Medium', assignedTo: 'FL-03', dueAt: '14:00', status: 'Assigned' },
  { warehouseTaskId: 5, taskNumber: 'TSK-2026-8805', clientId: 3, warehouseId: 2, taskType: 'Cycle Count', referenceDoc: 'CC-2026-0412', priority: 'Low', assignedTo: 'Unassigned', dueAt: '17:00', status: 'Queued' },
  { warehouseTaskId: 6, taskNumber: 'TSK-2026-8806', clientId: 2, warehouseId: 1, taskType: 'Loading', referenceDoc: 'SHP-2026-9012', priority: 'Critical', assignedTo: 'Arjun Mane', dueAt: '12:40', status: 'Retrying' },
];

export const OUTBOX_EVENTS: OutboxEvent[] = [
  { outboxEventId: 10041, eventType: 'SalesOrder.Allocated', aggregateId: 'SO-2026-9850', payloadSummary: '80 EA AUT-CLP-114 reserved', processingStatus: 'Processed', attempts: 1, createdDate: '12:21:09' },
  { outboxEventId: 10042, eventType: 'Equipment.FaultDetected', aggregateId: 'CNV-02', payloadSummary: 'Photo-eye jam outbound loop B', processingStatus: 'Pending', attempts: 1, createdDate: '12:18:22' },
  { outboxEventId: 10043, eventType: 'Webhook.ERP_GRN_POSTED', aggregateId: 'GRN-2026-5105', payloadSummary: 'SAP S/4HANA timeout retry', processingStatus: 'Retrying', attempts: 3, createdDate: '12:14:55' },
  { outboxEventId: 10044, eventType: 'QCInspection.Conditional', aggregateId: 'QC-2026-2214', payloadSummary: '118 accepted / 2 rejected', processingStatus: 'Processed', attempts: 1, createdDate: '11:52:10' },
];

export const EMPLOYEES: Employee[] = [
  { employeeId: 1, employeeCode: 'EMP-104', name: 'Rahul Verma', role: 'Senior Picker', warehouseId: 1, shift: 'Morning (06-14)', skills: ['RF Picking', 'ESD Handling', 'Pallet Jack'], tasksCompletedToday: 42, picksPerHour: 68, accuracyPct: 99.8, attendance: 'On Duty' },
  { employeeId: 2, employeeCode: 'EMP-108', name: 'Neha Sharma', role: 'Zone Lead', warehouseId: 1, shift: 'Morning (06-14)', skills: ['Wave Planning', 'Cold Chain', 'RF Picking'], tasksCompletedToday: 38, picksPerHour: 62, accuracyPct: 99.6, attendance: 'On Duty' },
  { employeeId: 3, employeeCode: 'EMP-112', name: 'Amit Kulkarni', role: 'Reach Truck Operator', warehouseId: 1, shift: 'Morning (06-14)', skills: ['Forklift Cert', 'Reach Truck', 'Heavy Putaway'], tasksCompletedToday: 29, picksPerHour: 44, accuracyPct: 99.2, attendance: 'On Duty' },
  { employeeId: 4, employeeCode: 'EMP-119', name: 'Deepak Patil', role: 'QC Inspector', warehouseId: 1, shift: 'Morning (06-14)', skills: ['AQL Sampling', 'ESD Cert', 'NCR Audit'], tasksCompletedToday: 16, picksPerHour: 0, accuracyPct: 100, attendance: 'On Duty' },
  { employeeId: 5, employeeCode: 'EMP-125', name: 'Kiran Bhosale', role: 'Picker', warehouseId: 2, shift: 'Afternoon (14-22)', skills: ['RF Picking', 'Returns QC'], tasksCompletedToday: 31, picksPerHour: 54, accuracyPct: 98.4, attendance: 'Break' },
  { employeeId: 6, employeeCode: 'EMP-131', name: 'Pooja Sawant', role: 'Packing Specialist', warehouseId: 1, shift: 'Morning (06-14)', skills: ['Cartonization', 'Hazmat Labeling', 'Manifesting'], tasksCompletedToday: 47, picksPerHour: 71, accuracyPct: 99.7, attendance: 'On Duty' },
];

export const RATE_CARDS: RateCard[] = [
  { rateCardId: 1, clientId: 1, code: 'RC-ALP-STR', serviceType: 'Storage', unit: 'Pallet / Day', rate: 58, effectiveFrom: '2025-04-01', status: 'Active' },
  { rateCardId: 2, clientId: 1, code: 'RC-ALP-INB', serviceType: 'Receiving', unit: 'Pallet', rate: 145, effectiveFrom: '2025-04-01', status: 'Active' },
  { rateCardId: 3, clientId: 1, code: 'RC-ALP-PCK', serviceType: 'Picking', unit: 'Order Line', rate: 28, effectiveFrom: '2025-04-01', status: 'Active' },
  { rateCardId: 4, clientId: 2, code: 'RC-BET-STR', serviceType: 'Storage', unit: 'Pallet / Day', rate: 64, effectiveFrom: '2025-01-01', status: 'Active' },
  { rateCardId: 5, clientId: 2, code: 'RC-BET-SHP', serviceType: 'Shipping', unit: 'Carton', rate: 85, effectiveFrom: '2025-01-01', status: 'Active' },
  { rateCardId: 6, clientId: 3, code: 'RC-GAM-PCK', serviceType: 'Picking', unit: 'Unit', rate: 12, effectiveFrom: '2024-06-01', status: 'Active' },
];

export const BILLABLE_EVENTS: BillableEvent[] = [
  { eventId: 1, eventDate: '2026-12-24', clientId: 1, warehouseId: 1, serviceType: 'Receiving', referenceDoc: 'GRN-2026-5104', quantity: 12, unitRate: 145, amount: 1740, invoiceStatus: 'Unbilled' },
  { eventId: 2, eventDate: '2026-12-24', clientId: 2, warehouseId: 1, serviceType: 'Shipping', referenceDoc: 'SHP-2026-9012', quantity: 12, unitRate: 85, amount: 1020, invoiceStatus: 'Unbilled' },
  { eventId: 3, eventDate: '2026-12-23', clientId: 1, warehouseId: 1, serviceType: 'Storage', referenceDoc: 'DAILY-STR-2312', quantity: 3180, unitRate: 58, amount: 184440, invoiceStatus: 'Unbilled' },
  { eventId: 4, eventDate: '2026-12-23', clientId: 3, warehouseId: 2, serviceType: 'Picking', referenceDoc: 'WV-2026-1038', quantity: 1940, unitRate: 12, amount: 23280, invoiceStatus: 'Billed' },
  { eventId: 5, eventDate: '2026-12-22', clientId: 2, warehouseId: 1, serviceType: 'Storage', referenceDoc: 'DAILY-STR-2212', quantity: 4210, unitRate: 64, amount: 269440, invoiceStatus: 'Billed' },
];

export const INVOICES: Invoice[] = [
  { invoiceId: 1, invoiceNumber: 'INV-2026-1201', clientId: 1, billingPeriod: 'Nov 2026', subtotal: 4280000, gstAmount: 770400, totalAmount: 5050400, dueDate: '2026-12-30', status: 'Issued' },
  { invoiceId: 2, invoiceNumber: 'INV-2026-1202', clientId: 2, billingPeriod: 'Nov 2026', subtotal: 6140000, gstAmount: 1105200, totalAmount: 7245200, dueDate: '2026-12-15', status: 'Paid' },
  { invoiceId: 3, invoiceNumber: 'INV-2026-1203', clientId: 3, billingPeriod: 'Dec H1 2026', subtotal: 2490000, gstAmount: 448200, totalAmount: 2938200, dueDate: '2026-12-20', status: 'Overdue' },
  { invoiceId: 4, invoiceNumber: 'INV-2026-1204', clientId: 4, billingPeriod: 'Dec 2026 (Draft)', subtotal: 840000, gstAmount: 151200, totalAmount: 991200, dueDate: '2027-01-15', status: 'Draft' },
];

export const SLA_CONFIGS: SLAConfig[] = [
  { slaId: 1, clientId: 1, metricName: 'Receiving-to-Putaway Turnaround', targetValue: '≤ 4.0 hrs', currentValue: '3.2 hrs', window: 'Rolling 30d', compliancePct: 99.1, breaches30d: 1, status: 'Healthy' },
  { slaId: 2, clientId: 1, metricName: 'Order Dispatch Cutoff SLA', targetValue: '≤ 4.0 hrs', currentValue: '3.7 hrs', window: 'Rolling 30d', compliancePct: 98.4, breaches30d: 2, status: 'Healthy' },
  { slaId: 3, clientId: 2, metricName: 'Inventory Record Accuracy', targetValue: '≥ 99.2%', currentValue: '99.4%', window: 'Monthly', compliancePct: 99.4, breaches30d: 0, status: 'Healthy' },
  { slaId: 4, clientId: 3, metricName: 'Same-Day Express Dispatch', targetValue: '≤ 3.0 hrs', currentValue: '3.4 hrs', window: 'Rolling 7d', compliancePct: 93.8, breaches30d: 6, status: 'At Risk' },
  { slaId: 5, clientId: 4, metricName: 'Cold-Chain Excursions', targetValue: '0 events', currentValue: '0 events', window: 'Rolling 30d', compliancePct: 100, breaches30d: 0, status: 'Healthy' },
];

export const INTEGRATIONS: Integration[] = [
  { integrationId: 1, name: 'SAP S/4HANA ERP', category: 'ERP', endpoint: 'https://erp.alpha.internal/odata/v4/wms', protocol: 'REST / OAuth2', successRate: 99.4, lastSync: '2 mins ago', status: 'Connected' },
  { integrationId: 2, name: 'Oracle NetSuite OMS', category: 'OMS', endpoint: 'https://oms.gammaretail.com/api/orders', protocol: 'Webhook + REST', successRate: 98.9, lastSync: '4 mins ago', status: 'Connected' },
  { integrationId: 3, name: 'BlueDart Carrier API', category: 'Carrier', endpoint: 'https://api.bluedart.com/v2/shipments', protocol: 'REST / JWT', successRate: 99.8, lastSync: '1 min ago', status: 'Connected' },
  { integrationId: 4, name: 'Dematic WCS Bridge', category: 'Equipment WCS', endpoint: 'wss://wcs-pnq01.nexora.local:8443', protocol: 'MQTT / gRPC', successRate: 96.2, lastSync: '18s ago', status: 'Degraded' },
  { integrationId: 5, name: 'TCI Express EDI 214', category: 'EDI', endpoint: 'sftp://edi.tciexpress.in/inbound', protocol: 'SFTP / AS2', successRate: 100, lastSync: '14 mins ago', status: 'Connected' },
];

export const AUDIT_LOGS: AuditLogEntry[] = [
  { auditId: 1, timestamp: '2026-12-24 12:22', user: 'Siddhesh Vetal', role: 'Super Admin', module: 'Automation', action: 'Enabled rule GRN-to-QC Auto Gate', entityRef: 'RULE-01', ipAddress: '10.24.11.42' },
  { auditId: 2, timestamp: '2026-12-24 12:08', user: 'Deepak Patil', role: 'QC Inspector', module: 'Quality Control', action: 'Moved 20 EA to Quarantine ZQ-A01-R02-S1', entityRef: 'QC-2026-2214', ipAddress: '10.24.15.88' },
  { auditId: 3, timestamp: '2026-12-24 11:45', user: 'Amit Kulkarni', role: 'Operations Lead', module: 'Inbound', action: 'Posted Goods Receipt GRN-2026-5105', entityRef: 'GRN-2026-5105', ipAddress: '10.24.14.12' },
  { auditId: 4, timestamp: '2026-12-24 11:12', user: 'Priya Menon', role: 'Warehouse Manager', module: 'Outbound', action: 'Released Picking Wave WV-2026-1042', entityRef: 'WV-2026-1042', ipAddress: '10.24.21.05' },
  { auditId: 5, timestamp: '2026-12-24 10:34', user: 'Siddhesh Vetal', role: 'Super Admin', module: 'Administration', action: 'Updated Client Viewer RBAC scope', entityRef: 'ROLE-05', ipAddress: '10.24.11.42' },
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  { id: 'n1', title: 'Conveyor fault on CNV-02', detail: 'Outbound sorter loop B halted due to photo-eye obstruction.', timestamp: '3m ago', severity: 'critical', read: false, route: '/equipment/dashboard' },
  { id: 'n2', title: 'SLA cutoff approaching', detail: 'SO-2026-9841 (Siemens Automation) due in 3h 30m — 1 line pending pick.', timestamp: '14m ago', severity: 'warning', read: false, route: '/outbound/orders' },
  { id: 'n3', title: 'GRN discrepancy flagged', detail: 'GRN-2026-5105 short by 2,800 units vs expected PO quantity.', timestamp: '39m ago', severity: 'warning', read: false, route: '/inbound/goods-receipts' },
  { id: 'n4', title: 'Wave WV-2026-1043 completed', detail: '4,800 units picked across 12 Beta Automotive orders.', timestamp: '1h ago', severity: 'info', read: true, route: '/outbound/waves' },
];

// Analytics series for Control Tower & Reports
export const INBOUND_OUTBOUND_SERIES = [
  { day: '18 Dec', inbound: 6420, outbound: 5890, returns: 140 },
  { day: '19 Dec', inbound: 7180, outbound: 6940, returns: 185 },
  { day: '20 Dec', inbound: 5900, outbound: 6210, returns: 112 },
  { day: '21 Dec', inbound: 4820, outbound: 5400, returns: 96 },
  { day: '22 Dec', inbound: 8240, outbound: 7850, returns: 204 },
  { day: '23 Dec', inbound: 7910, outbound: 8120, returns: 168 },
  { day: '24 Dec', inbound: 8600, outbound: 7460, returns: 132 },
];

export const ORDER_FULFILLMENT_SERIES = [
  { hour: '06:00', allocated: 42, picked: 28, packed: 18, dispatched: 12 },
  { hour: '08:00', allocated: 88, picked: 72, packed: 58, dispatched: 40 },
  { hour: '10:00', allocated: 124, picked: 108, packed: 92, dispatched: 74 },
  { hour: '12:00', allocated: 156, picked: 138, packed: 118, dispatched: 96 },
  { hour: '14:00', allocated: 184, picked: 162, packed: 144, dispatched: 122 },
  { hour: '16:00', allocated: 210, picked: 194, packed: 176, dispatched: 158 },
];

export const INVENTORY_MOVEMENT_SERIES = [
  { week: 'W47', received: 42100, shipped: 39400, accuracy: 99.2 },
  { week: 'W48', received: 46800, shipped: 44100, accuracy: 99.3 },
  { week: 'W49', received: 44200, shipped: 45900, accuracy: 99.4 },
  { week: 'W50', received: 51400, shipped: 48200, accuracy: 99.5 },
  { week: 'W51', received: 54900, shipped: 52800, accuracy: 99.6 },
];

export const REVENUE_BY_SERVICE = [
  { service: 'Storage', value: 6840000, fill: '#6366F1' },
  { service: 'Picking', value: 3420000, fill: '#14B8A6' },
  { service: 'Receiving', value: 1860000, fill: '#0EA5E9' },
  { service: 'Packing', value: 1240000, fill: '#8B5CF6' },
  { service: 'Shipping', value: 1920000, fill: '#F59E0B' },
];
