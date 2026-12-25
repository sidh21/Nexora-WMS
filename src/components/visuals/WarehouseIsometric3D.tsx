import { useState, useMemo } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Layers, Boxes, Users, Cpu } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export type IsometricLayer = 'occupancy' | 'client' | 'storage' | 'fleet';

interface RackDef {
  id: string;
  zone: string;
  zoneLabel: string;
  gx: number;
  gy: number;
  w: number;
  d: number;
  tiers: number;
  occupancy: number;
  client: string;
  clientColor: string;
  storageType: string;
  storageColor: string;
  skuSample: string;
  bins: number;
  occupiedBins: number;
}

const RACKS: RackDef[] = [
  // Zone A: High-Velocity Pick (Alpha Electronics)
  { id: 'ZA-A01', zone: 'ZA', zoneLabel: 'Zone A · High-Velocity Pick', gx: 1.2, gy: 1.2, w: 3.1, d: 0.9, tiers: 4, occupancy: 92, client: 'Alpha Electronics', clientColor: '#6366F1', storageType: 'High-Velocity Pick', storageColor: '#6366F1', skuSample: 'ELC-MCU-884', bins: 120, occupiedBins: 110 },
  { id: 'ZA-A02', zone: 'ZA', zoneLabel: 'Zone A · High-Velocity Pick', gx: 1.2, gy: 2.6, w: 3.1, d: 0.9, tiers: 4, occupancy: 84, client: 'Alpha Electronics', clientColor: '#6366F1', storageType: 'High-Velocity Pick', storageColor: '#6366F1', skuSample: 'ELC-PWR-220', bins: 120, occupiedBins: 101 },
  { id: 'ZA-A03', zone: 'ZA', zoneLabel: 'Zone A · High-Velocity Pick', gx: 1.2, gy: 4.0, w: 3.1, d: 0.9, tiers: 4, occupancy: 78, client: 'Alpha Electronics', clientColor: '#6366F1', storageType: 'High-Velocity Pick', storageColor: '#6366F1', skuSample: 'ELC-SNS-510', bins: 120, occupiedBins: 94 },
  { id: 'ZA-A04', zone: 'ZA', zoneLabel: 'Zone A · High-Velocity Pick', gx: 1.2, gy: 5.4, w: 3.1, d: 0.9, tiers: 3, occupancy: 56, client: 'Alpha Electronics', clientColor: '#6366F1', storageType: 'High-Velocity Pick', storageColor: '#6366F1', skuSample: 'ELC-MCU-884', bins: 120, occupiedBins: 67 },

  // Zone B: Automotive Heavy Racks (Beta Automotive)
  { id: 'ZB-A01', zone: 'ZB', zoneLabel: 'Zone B · Heavy Selective', gx: 5.3, gy: 1.2, w: 3.2, d: 1.0, tiers: 4, occupancy: 95, client: 'Beta Automotive', clientColor: '#14B8A6', storageType: 'Ambient Selective', storageColor: '#14B8A6', skuSample: 'AUT-BRG-6205', bins: 160, occupiedBins: 152 },
  { id: 'ZB-A02', zone: 'ZB', zoneLabel: 'Zone B · Heavy Selective', gx: 5.3, gy: 2.7, w: 3.2, d: 1.0, tiers: 4, occupancy: 88, client: 'Beta Automotive', clientColor: '#14B8A6', storageType: 'Ambient Selective', storageColor: '#14B8A6', skuSample: 'AUT-BRG-6308', bins: 160, occupiedBins: 141 },
  { id: 'ZB-A03', zone: 'ZB', zoneLabel: 'Zone B · Heavy Selective', gx: 5.3, gy: 4.2, w: 3.2, d: 1.0, tiers: 4, occupancy: 71, client: 'Beta Automotive', clientColor: '#14B8A6', storageType: 'Ambient Selective', storageColor: '#14B8A6', skuSample: 'AUT-CLP-114', bins: 160, occupiedBins: 114 },
  { id: 'ZB-A04', zone: 'ZB', zoneLabel: 'Zone B · Heavy Selective', gx: 5.3, gy: 5.7, w: 3.2, d: 1.0, tiers: 3, occupancy: 48, client: 'Beta Automotive', clientColor: '#14B8A6', storageType: 'Ambient Selective', storageColor: '#14B8A6', skuSample: 'AUT-BRG-6205', bins: 160, occupiedBins: 77 },

  // Zone C: Climate-Controlled Vault (Alpha / MedTech)
  { id: 'ZC-A01', zone: 'ZC', zoneLabel: 'Zone C · Climate Vault (16–20°C)', gx: 9.5, gy: 1.2, w: 2.3, d: 1.1, tiers: 4, occupancy: 86, client: 'Alpha Electronics', clientColor: '#6366F1', storageType: 'Temperature Controlled', storageColor: '#8B5CF6', skuSample: 'ELC-SNS-902', bins: 160, occupiedBins: 138 },
  { id: 'ZC-A02', zone: 'ZC', zoneLabel: 'Zone C · Climate Vault (16–20°C)', gx: 9.5, gy: 2.9, w: 2.3, d: 1.1, tiers: 4, occupancy: 64, client: 'Delta MedTech', clientColor: '#8B5CF6', storageType: 'Temperature Controlled', storageColor: '#8B5CF6', skuSample: 'MED-DX-704', bins: 160, occupiedBins: 102 },

  // Zone Q: Quarantine Cage
  { id: 'ZQ-A01', zone: 'ZQ', zoneLabel: 'Zone Q · QC Quarantine Cage', gx: 9.5, gy: 5.0, w: 2.3, d: 1.5, tiers: 2, occupancy: 38, client: 'Shared Hold', clientColor: '#F59E0B', storageType: 'Quarantine Cage', storageColor: '#F59E0B', skuSample: 'NCR-2026-0412', bins: 64, occupiedBins: 24 },
];

const FLEET_UNITS = [
  { code: 'AMR-01', gx: 2.6, gy: 2.15, type: 'AMR', status: 'Active', color: '#6366F1', task: 'PCK-3410' },
  { code: 'AMR-02', gx: 10.6, gy: 4.35, type: 'AMR', status: 'Active', color: '#6366F1', task: 'PTW-7713' },
  { code: 'AMR-04', gx: 4.75, gy: 4.8, type: 'AMR', status: 'Active', color: '#14B8A6', task: 'PTW-7711' },
  { code: 'FL-03', gx: 7.0, gy: 6.95, type: 'Forklift', status: 'Active', color: '#F59E0B', task: 'RPL-1190' },
];

const DOCK_SLOTS = [
  { code: 'D-01', gx: 1.6, occupied: true, direction: 'IN', label: 'MH-14-HG-8821' },
  { code: 'D-02', gx: 3.4, occupied: true, direction: 'IN', label: 'MH-12-PQ-3310' },
  { code: 'D-03', gx: 5.2, occupied: false, direction: 'IN', label: 'Open' },
  { code: 'D-05', gx: 7.4, occupied: true, direction: 'OUT', label: 'MH-43-BK-1094' },
  { code: 'D-06', gx: 9.2, occupied: true, direction: 'OUT', label: 'KA-01-AG-5540' },
  { code: 'D-07', gx: 11.0, occupied: false, direction: 'OUT', label: 'Open' },
];

function shadeHex(hex: string, factor: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.max(0, Math.round(((num >> 16) & 255) * factor)));
  const g = Math.min(255, Math.max(0, Math.round(((num >> 8) & 255) * factor)));
  const b = Math.min(255, Math.max(0, Math.round((num & 255) * factor)));
  return `rgb(${r},${g},${b})`;
}

function getOccupancyColor(occ: number): string {
  if (occ >= 90) return '#EF4444';
  if (occ >= 75) return '#6366F1';
  if (occ >= 50) return '#14B8A6';
  return '#F59E0B';
}

interface WarehouseIsometric3DProps {
  darkMode: boolean;
  onSelectRack?: (rack: RackDef) => void;
  warehouseCode?: string;
  compact?: boolean;
}

export function WarehouseIsometric3D({
  darkMode,
  onSelectRack,
  warehouseCode = 'WH-PNQ-01',
  compact = false,
}: WarehouseIsometric3DProps) {
  const [layer, setLayer] = useState<IsometricLayer>('occupancy');
  const [zoom, setZoom] = useState<number>(1);
  const [hovered, setHovered] = useState<RackDef | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Isometric projection centered for a 13 x 9 unit warehouse floor plate
  const tileW = 46;
  const tileH = 24;
  const unitZ = 19;
  const originX = 430;
  const originY = 128;

  const iso = (x: number, y: number, z = 0): [number, number] => [
    originX + (x - y) * tileW,
    originY + (x + y) * tileH - z * unitZ,
  ];

  const pt = (coords: [number, number][]) => coords.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

  const floorCols = 13;
  const floorRows = 8.4;

  const sortedRacks = useMemo(
    () => [...RACKS].sort((a, b) => a.gx + a.gy - (b.gx + b.gy)),
    []
  );

  const getRackColor = (r: RackDef): string => {
    if (layer === 'client') return r.clientColor;
    if (layer === 'storage') return r.storageColor;
    if (layer === 'fleet') return darkMode ? '#475569' : '#94A3B8';
    return getOccupancyColor(r.occupancy);
  };

  const floorFill = darkMode ? '#111827' : '#F1F5F9';
  const floorEdgeL = darkMode ? '#0F172A' : '#CBD5E1';
  const floorEdgeR = darkMode ? '#0B1120' : '#94A3B8';
  const gridStroke = darkMode ? 'rgba(148,163,184,0.11)' : 'rgba(100,116,139,0.18)';
  const frameStroke = darkMode ? '#334155' : '#94A3B8';
  const aisleTint = darkMode ? 'rgba(99,102,241,0.06)' : 'rgba(99,102,241,0.04)';

  const renderBox = (
    x: number,
    y: number,
    z: number,
    w: number,
    d: number,
    h: number,
    baseColor: string,
    strokeColor?: string,
    opacity = 1
  ) => {
    const p001 = iso(x, y, z + h);
    const p101 = iso(x + w, y, z + h);
    const p111 = iso(x + w, y + d, z + h);
    const p011 = iso(x, y + d, z + h);
    const p100 = iso(x + w, y, z);
    const p110 = iso(x + w, y + d, z);
    const p010 = iso(x, y + d, z);
    const s = strokeColor ?? 'rgba(15,23,42,0.16)';
    return (
      <g opacity={opacity}>
        {/* Left face */}
        <polygon points={pt([p011, p111, p110, p010])} fill={shadeHex(baseColor, 0.86)} stroke={s} strokeWidth={0.6} />
        {/* Right face */}
        <polygon points={pt([p101, p111, p110, p100])} fill={shadeHex(baseColor, 0.68)} stroke={s} strokeWidth={0.6} />
        {/* Top face */}
        <polygon points={pt([p001, p101, p111, p011])} fill={shadeHex(baseColor, 1.12)} stroke={s} strokeWidth={0.6} />
      </g>
    );
  };

  return (
    <div className="relative flex flex-col w-full h-full select-none">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-0.5 rounded-md">
          {(
            [
              { id: 'occupancy', label: 'Occupancy', icon: Layers },
              { id: 'client', label: 'Clients', icon: Users },
              { id: 'storage', label: 'Zones', icon: Boxes },
              { id: 'fleet', label: 'AMR Fleet', icon: Cpu },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = layer === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setLayer(tab.id)}
                className={cn(
                  'inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                  active
                    ? 'bg-white dark:bg-[#111827] text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <span className="hidden sm:inline text-xs font-mono text-slate-500 dark:text-slate-400 mr-1">
            {warehouseCode} · 4 Zones · 1,684 Bins
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.12).toFixed(2))))}
            className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            title="Zoom out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.45, Number((z + 0.12).toFixed(2))))}
            className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            title="Zoom in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setZoom(1);
              setSelectedId(null);
            }}
            className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            title="Reset view"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Isometric Stage */}
      <div
        className={cn(
          'relative w-full overflow-hidden canvas-grid flex items-center justify-center',
          compact ? 'h-[320px]' : 'h-[390px]'
        )}
      >
        <svg
          viewBox="0 0 1000 500"
          className="w-full h-full transition-transform duration-200 ease-out"
          style={{ transform: `scale(${zoom})`, transformOrigin: '50% 50%' }}
        >
          {/* Ambient soft shadow under slab */}
          <polygon
            points={pt([
              iso(0.2, 0.2, -0.7),
              iso(floorCols + 0.2, 0.2, -0.7),
              iso(floorCols + 0.2, floorRows + 0.2, -0.7),
              iso(0.2, floorRows + 0.2, -0.7),
            ])}
            fill={darkMode ? 'rgba(0,0,0,0.45)' : 'rgba(15,23,42,0.08)'}
          />

          {/* Main concrete floor slab */}
          <polygon
            points={pt([iso(0, floorRows, 0), iso(floorCols, floorRows, 0), iso(floorCols, floorRows, -0.45), iso(0, floorRows, -0.45)])}
            fill={floorEdgeL}
          />
          <polygon
            points={pt([iso(floorCols, 0, 0), iso(floorCols, floorRows, 0), iso(floorCols, floorRows, -0.45), iso(floorCols, 0, -0.45)])}
            fill={floorEdgeR}
          />
          <polygon
            points={pt([iso(0, 0, 0), iso(floorCols, 0, 0), iso(floorCols, floorRows, 0), iso(0, floorRows, 0)])}
            fill={floorFill}
            stroke={frameStroke}
            strokeWidth={1}
          />

          {/* Architectural floor grid */}
          {Array.from({ length: floorCols + 1 }).map((_, i) => (
            <line
              key={`gx-${i}`}
              x1={iso(i, 0)[0]}
              y1={iso(i, 0)[1]}
              x2={iso(i, floorRows)[0]}
              y2={iso(i, floorRows)[1]}
              stroke={gridStroke}
              strokeWidth={0.7}
            />
          ))}
          {Array.from({ length: 9 }).map((_, j) => (
            <line
              key={`gy-${j}`}
              x1={iso(0, j)[0]}
              y1={iso(0, j)[1]}
              x2={iso(floorCols, j)[0]}
              y2={iso(floorCols, j)[1]}
              stroke={gridStroke}
              strokeWidth={0.7}
            />
          ))}

          {/* Cross-aisle AGV highway guide strips */}
          <polygon
            points={pt([iso(4.5, 0.8), iso(5.1, 0.8), iso(5.1, 7.6), iso(4.5, 7.6)])}
            fill={aisleTint}
          />
          <polygon
            points={pt([iso(0.8, 6.9), iso(12.2, 6.9), iso(12.2, 7.6), iso(0.8, 7.6)])}
            fill={aisleTint}
          />

          {/* AMR Navigation dashed path */}
          <polyline
            points={pt([
              iso(2.6, 2.15, 0.02),
              iso(4.8, 2.15, 0.02),
              iso(4.8, 7.2, 0.02),
              iso(10.6, 7.2, 0.02),
              iso(10.6, 4.35, 0.02),
            ])}
            fill="none"
            stroke={layer === 'fleet' ? '#6366F1' : darkMode ? 'rgba(99,102,241,0.35)' : 'rgba(99,102,241,0.28)'}
            strokeWidth={layer === 'fleet' ? 2.2 : 1.2}
            strokeDasharray="5 4"
          />

          {/* Back perimeter low architectural wall */}
          <polygon
            points={pt([iso(0, 0, 0), iso(floorCols, 0, 0), iso(floorCols, 0, 1.8), iso(0, 0, 1.8)])}
            fill={darkMode ? '#172033' : '#E2E8F0'}
            stroke={frameStroke}
            strokeWidth={0.8}
          />
          <polygon
            points={pt([iso(0, 0, 0), iso(0, floorRows, 0), iso(0, floorRows, 1.8), iso(0, 0, 1.8)])}
            fill={darkMode ? '#131b2c' : '#EDF2F7'}
            stroke={frameStroke}
            strokeWidth={0.8}
          />

          {/* Subtle dock zone markings on front wall */}
          {DOCK_SLOTS.map((d) => {
            const pA = iso(d.gx - 0.35, floorRows - 0.65, 0.01);
            const pB = iso(d.gx + 0.55, floorRows - 0.65, 0.01);
            const pC = iso(d.gx + 0.55, floorRows - 0.02, 0.01);
            const pD = iso(d.gx - 0.35, floorRows - 0.02, 0.01);
            const [lx, ly] = iso(d.gx + 0.1, floorRows + 0.35, 0);
            return (
              <g key={d.code}>
                <polygon
                  points={pt([pA, pB, pC, pD])}
                  fill={
                    d.occupied
                      ? d.direction === 'IN'
                        ? 'rgba(20,184,166,0.28)'
                        : 'rgba(99,102,241,0.28)'
                      : 'rgba(148,163,184,0.16)'
                  }
                  stroke={d.occupied ? (d.direction === 'IN' ? '#14B8A6' : '#6366F1') : frameStroke}
                  strokeWidth={0.8}
                />
                {d.occupied &&
                  renderBox(
                    d.gx - 0.25,
                    floorRows + 0.05,
                    0,
                    0.75,
                    1.05,
                    0.9,
                    d.direction === 'IN' ? '#14B8A6' : '#6366F1',
                    darkMode ? '#0F172A' : '#FFFFFF',
                    0.92
                  )}
                <text
                  x={lx}
                  y={ly + (d.occupied ? 16 : 6)}
                  fontSize={9}
                  fontFamily="IBM Plex Mono, monospace"
                  textAnchor="middle"
                  fill={darkMode ? '#94A3B8' : '#475569'}
                >
                  {d.code}
                </text>
              </g>
            );
          })}

          {/* Zone Q floor hatching */}
          <polygon
            points={pt([iso(9.3, 4.8, 0.01), iso(12.0, 4.8, 0.01), iso(12.0, 6.7, 0.01), iso(9.3, 6.7, 0.01)])}
            fill="rgba(245,158,11,0.08)"
            stroke="#F59E0B"
            strokeWidth={0.8}
            strokeDasharray="4 3"
          />

          {/* 3D Racking Bays & Pallet Stacks */}
          {sortedRacks.map((rack) => {
            const isHovered = hovered?.id === rack.id;
            const isSelected = selectedId === rack.id;
            const accent = getRackColor(rack);
            const dimmed = hovered && !isHovered;

            // Render stacked solid pallet tiers inside each racking bay
            const segCount = 3;
            const segW = (rack.w - 0.2) / segCount;

            return (
              <g
                key={rack.id}
                className="cursor-pointer transition-opacity duration-150"
                opacity={dimmed ? 0.55 : 1}
                onMouseEnter={() => setHovered(rack)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => {
                  setSelectedId(rack.id);
                  onSelectRack?.(rack);
                }}
              >
                {/* Rack floor pad */}
                <polygon
                  points={pt([
                    iso(rack.gx - 0.08, rack.gy - 0.08, 0.01),
                    iso(rack.gx + rack.w + 0.08, rack.gy - 0.08, 0.01),
                    iso(rack.gx + rack.w + 0.08, rack.gy + rack.d + 0.08, 0.01),
                    iso(rack.gx - 0.08, rack.gy + rack.d + 0.08, 0.01),
                  ])}
                  fill={isSelected || isHovered ? 'rgba(99,102,241,0.18)' : 'transparent'}
                  stroke={isSelected || isHovered ? '#6366F1' : 'transparent'}
                  strokeWidth={1.2}
                />

                {/* Tiered solid boxes */}
                {Array.from({ length: rack.tiers }).map((_, t) => {
                  const z = t * 0.62;
                  const fillRate = rack.occupancy / 100;
                  return Array.from({ length: segCount }).map((__, sIdx) => {
                    const hash = ((t + 1) * 19 + (sIdx + 1) * 31 + rack.id.charCodeAt(4) * 7) % 100;
                    const filled = hash / 100 < fillRate + 0.08;
                    if (!filled && t > 0) return null;
                    const bx = rack.gx + 0.08 + sIdx * segW;
                    const palletColor = filled
                      ? accent
                      : darkMode
                        ? '#1E293B'
                        : '#CBD5E1';
                    return (
                      <g key={`${rack.id}-${t}-${sIdx}`}>
                        {renderBox(
                          bx + 0.03,
                          rack.gy + 0.06,
                          z + 0.04,
                          segW - 0.09,
                          rack.d - 0.12,
                          0.48,
                          palletColor,
                          darkMode ? 'rgba(15,23,42,0.55)' : 'rgba(255,255,255,0.45)',
                          filled ? 1 : 0.45
                        )}
                      </g>
                    );
                  });
                })}

                {/* Rack steel top rail label */}
                {(() => {
                  const [lx, ly] = iso(rack.gx + rack.w / 2, rack.gy + rack.d / 2, rack.tiers * 0.62 + 0.2);
                  return (
                    <text
                      x={lx}
                      y={ly}
                      fontSize={9}
                      fontFamily="IBM Plex Mono, monospace"
                      fontWeight={isSelected || isHovered ? 600 : 500}
                      textAnchor="middle"
                      fill={isSelected || isHovered ? '#6366F1' : darkMode ? '#E2E8F0' : '#1E293B'}
                      opacity={isHovered || isSelected ? 1 : 0.72}
                    >
                      {rack.id}
                    </text>
                  );
                })()}
              </g>
            );
          })}

          {/* Animated / Live AMR & Forklift Units */}
          {FLEET_UNITS.map((unit) => {
            const [cx, cy] = iso(unit.gx, unit.gy, 0.35);
            return (
              <g key={unit.code}>
                {renderBox(
                  unit.gx - 0.22,
                  unit.gy - 0.2,
                  0.04,
                  0.44,
                  0.4,
                  unit.type === 'Forklift' ? 0.56 : 0.28,
                  unit.color,
                  darkMode ? '#0F172A' : '#FFFFFF'
                )}
                {layer === 'fleet' && (
                  <g transform={`translate(${cx}, ${cy - 18})`}>
                    <rect
                      x={-26}
                      y={-12}
                      width={52}
                      height={16}
                      rx={3}
                      fill={darkMode ? '#0F172A' : '#111827'}
                      stroke={unit.color}
                      strokeWidth={0.8}
                    />
                    <text
                      x={0}
                      y={-1}
                      fontSize={8}
                      fontFamily="IBM Plex Mono, monospace"
                      fill="#F8FAFC"
                      textAnchor="middle"
                    >
                      {unit.code}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Architectural Zone Floor Labels */}
          <text
            x={iso(2.7, 0.65)[0]}
            y={iso(2.7, 0.65)[1]}
            fontSize={9.5}
            fontWeight={600}
            fill={darkMode ? '#94A3B8' : '#475569'}
            textAnchor="middle"
          >
            ZONE A · PICK
          </text>
          <text
            x={iso(6.9, 0.65)[0]}
            y={iso(6.9, 0.65)[1]}
            fontSize={9.5}
            fontWeight={600}
            fill={darkMode ? '#94A3B8' : '#475569'}
            textAnchor="middle"
          >
            ZONE B · HEAVY
          </text>
          <text
            x={iso(10.65, 0.65)[0]}
            y={iso(10.65, 0.65)[1]}
            fontSize={9.5}
            fontWeight={600}
            fill={darkMode ? '#94A3B8' : '#475569'}
            textAnchor="middle"
          >
            ZONE C · VAULT
          </text>
          <text
            x={iso(10.65, 4.55)[0]}
            y={iso(10.65, 4.55)[1]}
            fontSize={8.5}
            fontWeight={600}
            fill="#D97706"
            textAnchor="middle"
          >
            QUARANTINE
          </text>
        </svg>

        {/* Floating Interactive Rack Inspector Card */}
        {hovered && (
          <div className="pointer-events-none absolute top-3 right-3 w-60 surface-elevated p-3 text-xs">
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                {hovered.id}
              </span>
              <span className="font-mono tabular-nums text-indigo-600 dark:text-indigo-400 font-semibold">
                {hovered.occupancy}% full
              </span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 mb-2">{hovered.zoneLabel}</p>
            <div className="grid grid-cols-2 gap-y-1 text-[11px] pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-slate-500 dark:text-slate-400">Client</span>
              <span className="text-right font-medium text-slate-800 dark:text-slate-200">{hovered.client}</span>
              <span className="text-slate-500 dark:text-slate-400">Primary SKU</span>
              <span className="text-right font-mono text-slate-800 dark:text-slate-200">{hovered.skuSample}</span>
              <span className="text-slate-500 dark:text-slate-400">Bins Used</span>
              <span className="text-right font-mono tabular-nums text-slate-800 dark:text-slate-200">
                {hovered.occupiedBins} / {hovered.bins}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Legend Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
        {layer === 'occupancy' && (
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[2px] bg-red-500" />90%+ Critical</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[2px] bg-indigo-500" />75–89% High</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[2px] bg-teal-500" />50–74% Balanced</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[2px] bg-amber-500" />&lt;50% Open / Hold</span>
          </div>
        )}
        {layer === 'client' && (
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[2px] bg-indigo-500" />Alpha Electronics</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[2px] bg-teal-500" />Beta Automotive</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[2px] bg-violet-500" />Delta MedTech</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[2px] bg-amber-500" />Shared Quarantine</span>
          </div>
        )}
        {layer === 'storage' && (
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[2px] bg-indigo-500" />High-Velocity Pick</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[2px] bg-teal-500" />Ambient Selective</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[2px] bg-violet-500" />Climate Vault</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[2px] bg-amber-500" />Quarantine Cage</span>
          </div>
        )}
        {layer === 'fleet' && (
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[2px] bg-indigo-500" />AMR LocusBots (3 Active)</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[2px] bg-amber-500" />Forklift FL-03</span>
            <span className="text-slate-400">Dashed line indicates active AGV route</span>
          </div>
        )}
        <span>Click any rack bay to inspect bins</span>
      </div>
    </div>
  );
}
