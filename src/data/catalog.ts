// ============================================================
// Mock Hardware Catalog
// Mirrors the `components` table in the ERD.
// `specifications` uses JSONB-style nested object.
// ============================================================

import { IComponent, CPUSpec, MotherboardSpec, RAMSpec, PSUSpec, GPUSpec } from '../types';

export const catalogData: IComponent[] = [
  // ============================================================
  // CPUs
  // ============================================================
  {
    id: 'cpu-001',
    category: 'CPU',
    brand: 'Intel',
    model: 'Core i9-13900K',
    price: 549.99,
    tdp: 125,
    specifications: {
      socketType: 'LGA1700',
      coreCount: 24,
      integratedGraphics: true,
    } as CPUSpec,
  },
  {
    id: 'cpu-002',
    category: 'CPU',
    brand: 'Intel',
    model: 'Core i7-13700K',
    price: 399.99,
    tdp: 125,
    specifications: {
      socketType: 'LGA1700',
      coreCount: 16,
      integratedGraphics: true,
    } as CPUSpec,
  },
  {
    id: 'cpu-003',
    category: 'CPU',
    brand: 'Intel',
    model: 'Core i5-13600K',
    price: 289.99,
    tdp: 125,
    specifications: {
      socketType: 'LGA1700',
      coreCount: 14,
      integratedGraphics: true,
    } as CPUSpec,
  },
  {
    id: 'cpu-004',
    category: 'CPU',
    brand: 'Intel',
    model: 'Core i3-13100',
    price: 134.99,
    tdp: 60,
    specifications: {
      socketType: 'LGA1700',
      coreCount: 4,
      integratedGraphics: true,
    } as CPUSpec,
  },
  {
    id: 'cpu-005',
    category: 'CPU',
    brand: 'AMD',
    model: 'Ryzen 9 7950X',
    price: 699.99,
    tdp: 170,
    specifications: {
      socketType: 'AM5',
      coreCount: 16,
      integratedGraphics: false,
    } as CPUSpec,
  },
  {
    id: 'cpu-006',
    category: 'CPU',
    brand: 'AMD',
    model: 'Ryzen 7 7700X',
    price: 349.99,
    tdp: 105,
    specifications: {
      socketType: 'AM5',
      coreCount: 8,
      integratedGraphics: false,
    } as CPUSpec,
  },
  {
    id: 'cpu-007',
    category: 'CPU',
    brand: 'AMD',
    model: 'Ryzen 5 7600X',
    price: 249.99,
    tdp: 105,
    specifications: {
      socketType: 'AM5',
      coreCount: 6,
      integratedGraphics: false,
    } as CPUSpec,
  },
  {
    id: 'cpu-008',
    category: 'CPU',
    brand: 'AMD',
    model: 'Ryzen 5 5600X',
    price: 149.99,
    tdp: 65,
    specifications: {
      socketType: 'AM4',
      coreCount: 6,
      integratedGraphics: false,
    } as CPUSpec,
  },

  // ============================================================
  // Motherboards
  // ============================================================
  {
    id: 'mobo-001',
    category: 'MOBO',
    brand: 'ASUS',
    model: 'ROG Maximus Z790 Hero',
    price: 599.99,
    tdp: 15,
    specifications: {
      socketType: 'LGA1700',
      chipset: 'Z790',
      formFactor: 'ATX',
      supportedMemoryType: 'DDR5',
      pcieLanes: 20,
    } as MotherboardSpec,
  },
  {
    id: 'mobo-002',
    category: 'MOBO',
    brand: 'MSI',
    model: 'MAG Z790 Tomahawk WiFi',
    price: 279.99,
    tdp: 12,
    specifications: {
      socketType: 'LGA1700',
      chipset: 'Z790',
      formFactor: 'ATX',
      supportedMemoryType: 'DDR5',
      pcieLanes: 20,
    } as MotherboardSpec,
  },
  {
    id: 'mobo-003',
    category: 'MOBO',
    brand: 'Gigabyte',
    model: 'B760M DS3H DDR4',
    price: 119.99,
    tdp: 10,
    specifications: {
      socketType: 'LGA1700',
      chipset: 'B760',
      formFactor: 'mATX',
      supportedMemoryType: 'DDR4',
      pcieLanes: 16,
    } as MotherboardSpec,
  },
  {
    id: 'mobo-004',
    category: 'MOBO',
    brand: 'ASUS',
    model: 'ROG Crosshair X670E Hero',
    price: 549.99,
    tdp: 15,
    specifications: {
      socketType: 'AM5',
      chipset: 'X670E',
      formFactor: 'ATX',
      supportedMemoryType: 'DDR5',
      pcieLanes: 24,
    } as MotherboardSpec,
  },
  {
    id: 'mobo-005',
    category: 'MOBO',
    brand: 'MSI',
    model: 'MAG X670E Tomahawk WiFi',
    price: 299.99,
    tdp: 12,
    specifications: {
      socketType: 'AM5',
      chipset: 'X670E',
      formFactor: 'ATX',
      supportedMemoryType: 'DDR5',
      pcieLanes: 20,
    } as MotherboardSpec,
  },
  {
    id: 'mobo-006',
    category: 'MOBO',
    brand: 'ASRock',
    model: 'B650M-HDV/M.2',
    price: 129.99,
    tdp: 8,
    specifications: {
      socketType: 'AM5',
      chipset: 'B650',
      formFactor: 'mATX',
      supportedMemoryType: 'DDR5',
      pcieLanes: 16,
    } as MotherboardSpec,
  },
  {
    id: 'mobo-007',
    category: 'MOBO',
    brand: 'ASUS',
    model: 'TUF Gaming B550-Plus',
    price: 149.99,
    tdp: 10,
    specifications: {
      socketType: 'AM4',
      chipset: 'B550',
      formFactor: 'ATX',
      supportedMemoryType: 'DDR4',
      pcieLanes: 20,
    } as MotherboardSpec,
  },
  {
    id: 'mobo-008',
    category: 'MOBO',
    brand: 'MSI',
    model: 'B450 Tomahawk Max',
    price: 99.99,
    tdp: 8,
    specifications: {
      socketType: 'AM4',
      chipset: 'B450',
      formFactor: 'ATX',
      supportedMemoryType: 'DDR4',
      pcieLanes: 16,
    } as MotherboardSpec,
  },

  // ============================================================
  // RAM
  // ============================================================
  {
    id: 'ram-001',
    category: 'RAM',
    brand: 'Corsair',
    model: 'Dominator Platinum RGB 32GB',
    price: 179.99,
    tdp: 5,
    specifications: {
      memoryType: 'DDR5',
      capacityGB: 32,
      speedMHz: 6000,
    } as RAMSpec,
  },
  {
    id: 'ram-002',
    category: 'RAM',
    brand: 'G.Skill',
    model: 'Trident Z5 RGB 32GB',
    price: 219.99,
    tdp: 5,
    specifications: {
      memoryType: 'DDR5',
      capacityGB: 32,
      speedMHz: 6400,
    } as RAMSpec,
  },
  {
    id: 'ram-003',
    category: 'RAM',
    brand: 'Kingston',
    model: 'Fury Beast 16GB',
    price: 79.99,
    tdp: 3,
    specifications: {
      memoryType: 'DDR5',
      capacityGB: 16,
      speedMHz: 5200,
    } as RAMSpec,
  },
  {
    id: 'ram-004',
    category: 'RAM',
    brand: 'Corsair',
    model: 'Vengeance RGB 32GB',
    price: 89.99,
    tdp: 4,
    specifications: {
      memoryType: 'DDR4',
      capacityGB: 32,
      speedMHz: 3600,
    } as RAMSpec,
  },
  {
    id: 'ram-005',
    category: 'RAM',
    brand: 'G.Skill',
    model: 'Ripjaws V 16GB',
    price: 49.99,
    tdp: 3,
    specifications: {
      memoryType: 'DDR4',
      capacityGB: 16,
      speedMHz: 3200,
    } as RAMSpec,
  },
  {
    id: 'ram-006',
    category: 'RAM',
    brand: 'Kingston',
    model: 'Fury Beast 8GB',
    price: 29.99,
    tdp: 2,
    specifications: {
      memoryType: 'DDR4',
      capacityGB: 8,
      speedMHz: 3200,
    } as RAMSpec,
  },

  // ============================================================
  // PSUs
  // ============================================================
  {
    id: 'psu-001',
    category: 'PSU',
    brand: 'Corsair',
    model: 'RM1000x SHIFT',
    price: 189.99,
    tdp: 0,
    specifications: {
      wattage: 1000,
      formFactor: 'ATX',
      efficiencyRating: '80+ Gold',
    } as PSUSpec,
  },
  {
    id: 'psu-002',
    category: 'PSU',
    brand: 'EVGA',
    model: 'SuperNOVA 850 G6',
    price: 139.99,
    tdp: 0,
    specifications: {
      wattage: 850,
      formFactor: 'ATX',
      efficiencyRating: '80+ Gold',
    } as PSUSpec,
  },
  {
    id: 'psu-003',
    category: 'PSU',
    brand: 'be quiet!',
    model: 'Straight Power 11 750W',
    price: 129.99,
    tdp: 0,
    specifications: {
      wattage: 750,
      formFactor: 'ATX',
      efficiencyRating: '80+ Platinum',
    } as PSUSpec,
  },
  {
    id: 'psu-004',
    category: 'PSU',
    brand: 'Seasonic',
    model: 'Focus GX-650',
    price: 109.99,
    tdp: 0,
    specifications: {
      wattage: 650,
      formFactor: 'ATX',
      efficiencyRating: '80+ Gold',
    } as PSUSpec,
  },
  {
    id: 'psu-005',
    category: 'PSU',
    brand: 'Corsair',
    model: 'CV 550',
    price: 59.99,
    tdp: 0,
    specifications: {
      wattage: 550,
      formFactor: 'ATX',
      efficiencyRating: '80+ Bronze',
    } as PSUSpec,
  },
  {
    id: 'psu-006',
    category: 'PSU',
    brand: 'Cooler Master',
    model: 'MWE Gold 450W',
    price: 49.99,
    tdp: 0,
    specifications: {
      wattage: 450,
      formFactor: 'ATX',
      efficiencyRating: '80+ Bronze',
    } as PSUSpec,
  },

  // ============================================================
  // GPUs
  // ============================================================
  {
    id: 'gpu-001',
    category: 'GPU',
    brand: 'NVIDIA',
    model: 'GeForce RTX 4090',
    price: 1599.99,
    tdp: 450,
    specifications: {
      pcieVersion: 'PCIe 4.0',
      vramGB: 24,
      memoryType: 'GDDR6X',
    } as GPUSpec,
  },
  {
    id: 'gpu-002',
    category: 'GPU',
    brand: 'NVIDIA',
    model: 'GeForce RTX 4080 Super',
    price: 999.99,
    tdp: 320,
    specifications: {
      pcieVersion: 'PCIe 4.0',
      vramGB: 16,
      memoryType: 'GDDR6X',
    } as GPUSpec,
  },
  {
    id: 'gpu-003',
    category: 'GPU',
    brand: 'NVIDIA',
    model: 'GeForce RTX 4070 Ti',
    price: 799.99,
    tdp: 285,
    specifications: {
      pcieVersion: 'PCIe 4.0',
      vramGB: 12,
      memoryType: 'GDDR6X',
    } as GPUSpec,
  },
  {
    id: 'gpu-004',
    category: 'GPU',
    brand: 'NVIDIA',
    model: 'GeForce RTX 4070',
    price: 599.99,
    tdp: 200,
    specifications: {
      pcieVersion: 'PCIe 4.0',
      vramGB: 12,
      memoryType: 'GDDR6X',
    } as GPUSpec,
  },
  {
    id: 'gpu-005',
    category: 'GPU',
    brand: 'AMD',
    model: 'Radeon RX 7900 XTX',
    price: 949.99,
    tdp: 355,
    specifications: {
      pcieVersion: 'PCIe 4.0',
      vramGB: 24,
      memoryType: 'GDDR6',
    } as GPUSpec,
  },
  {
    id: 'gpu-006',
    category: 'GPU',
    brand: 'AMD',
    model: 'Radeon RX 7800 XT',
    price: 499.99,
    tdp: 263,
    specifications: {
      pcieVersion: 'PCIe 4.0',
      vramGB: 16,
      memoryType: 'GDDR6',
    } as GPUSpec,
  },
  {
    id: 'gpu-007',
    category: 'GPU',
    brand: 'NVIDIA',
    model: 'GeForce RTX 3060',
    price: 299.99,
    tdp: 170,
    specifications: {
      pcieVersion: 'PCIe 4.0',
      vramGB: 12,
      memoryType: 'GDDR6',
    } as GPUSpec,
  },
  {
    id: 'gpu-008',
    category: 'GPU',
    brand: 'AMD',
    model: 'Radeon RX 6600 XT',
    price: 249.99,
    tdp: 160,
    specifications: {
      pcieVersion: 'PCIe 4.0',
      vramGB: 8,
      memoryType: 'GDDR6',
    } as GPUSpec,
  },
];

/** Returns all components of a specific category */
export function getByCategory(category: string): IComponent[] {
  return catalogData.filter((c) => c.category === category);
}

/** Returns a component by its ID */
export function getById(id: string): IComponent | undefined {
  return catalogData.find((c) => c.id === id);
}

/** Returns catalog stats */
export function getCatalogStats() {
  return {
    total: catalogData.length,
    cpus: catalogData.filter((c) => c.category === 'CPU').length,
    mobos: catalogData.filter((c) => c.category === 'MOBO').length,
    ram: catalogData.filter((c) => c.category === 'RAM').length,
    psus: catalogData.filter((c) => c.category === 'PSU').length,
    gpus: catalogData.filter((c) => c.category === 'GPU').length,
  };
}
