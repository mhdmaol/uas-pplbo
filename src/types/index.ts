// ============================================================
// TypeScript Interfaces & Type Definitions
// Mirrors the ERD and Domain Class structure
// ============================================================

export type ComponentCategory = 'CPU' | 'MOBO' | 'RAM' | 'PSU' | 'GPU';
export type UserRole = 'USER' | 'ADMIN';

// ---- Specification sub-types (mapped from JSONB column) ----

export interface CPUSpec {
  socketType: string;
  coreCount: number;
  integratedGraphics: boolean;
}

export interface MotherboardSpec {
  socketType: string;
  chipset: string;
  formFactor: string;
  supportedMemoryType: string;
  pcieLanes: number;
}

export interface RAMSpec {
  memoryType: string;
  capacityGB: number;
  speedMHz: number;
}

export interface PSUSpec {
  wattage: number;
  formFactor: string;
  efficiencyRating: string;
}

export interface GPUSpec {
  pcieVersion: string;
  vramGB: number;
  memoryType: string;
}

export type ComponentSpec = CPUSpec | MotherboardSpec | RAMSpec | PSUSpec | GPUSpec;

// ---- Base Component Interface (mirrors `components` table) ----

export interface IComponent {
  id: string;
  category: ComponentCategory;
  brand: string;
  model: string;
  price: number;
  tdp: number; // tdp_wattage in ERD
  specifications: ComponentSpec;
  imageUrl?: string;
}

// ---- Build Interfaces (mirrors `builds` + `build_items` tables) ----

export interface IBuildItem {
  componentId: string;
  component: IComponent;
  quantity: number;
}

export interface ISavedBuild {
  id: string;
  userId: string;
  name: string;
  createdAt: string;
  items: IBuildItem[];
}

// ---- Derived/Computed types (NOT stored persistently) ----

export interface CompatibilityIssue {
  type: 'error' | 'warning';
  message: string;
  category?: ComponentCategory;
}

export interface CompatibilityResult {
  isValid: boolean;
  issues: CompatibilityIssue[];
}

export interface PowerAssessment {
  totalTdp: number;
  psuWattage: number;
  utilizationPercent: number;
  status: 'optimal' | 'warning' | 'insufficient' | 'no_psu';
}

// ---- User Interface (mirrors `users` table) ----

export interface IUser {
  id: string;
  email: string;
  role: UserRole;
}

// ---- Current Builder State ----

export interface BuilderSlots {
  cpu: IComponent | null;
  mobo: IComponent | null;
  ram: IComponent | null;
  psu: IComponent | null;
  gpu: IComponent | null;
}

export type SlotKey = keyof BuilderSlots;
