// ============================================================
// Validator Class: CompatibilityEngine
// Kelas independen yang memproses logika validasi (Business Logic).
// Semua metode bersifat static — tidak menyimpan state internal.
// ============================================================

import { CPU } from './sub-components/CPU';
import { Motherboard } from './sub-components/Motherboard';
import { RAM } from './sub-components/RAM';
import { PSU } from './sub-components/PSU';
import { GPU } from './sub-components/GPU';

export class CompatibilityEngine {
  /**
   * Checks if CPU socket type matches Motherboard socket type.
   * e.g. LGA1700 (CPU) must match LGA1700 (Motherboard)
   */
  static checkSocket(cpu: CPU, mobo: Motherboard): boolean {
    return cpu.socketType.toLowerCase() === mobo.socketType.toLowerCase();
  }

  /**
   * Checks if RAM memory type is supported by the Motherboard.
   * e.g. DDR5 (RAM) must match DDR5 (Motherboard supportedMemoryType)
   */
  static checkMemory(ram: RAM, mobo: Motherboard): boolean {
    return ram.memoryType.toLowerCase() === mobo.supportedMemoryType.toLowerCase();
  }

  /**
   * Validates that the PSU has enough wattage to power all components.
   * Applies a 20% safety headroom — PSU must deliver at least totalTdp * 1.2W.
   * Responsibility of PSU capacity check stays here; power draw calculation
   * stays in PCBuild.getTotalPowerDraw().
   */
  static validatePsuCapacity(totalTdp: number, psu: PSU): boolean {
    return psu.wattage >= totalTdp * 1.2;
  }

  /**
   * Checks that the Motherboard has enough PCIe lanes for the GPU.
   * A discrete GPU requires a minimum x16 PCIe slot.
   */
  static checkPcieCompatibility(gpu: GPU, mobo: Motherboard): boolean {
    return mobo.pcieLanes >= 16;
  }

  /**
   * Returns recommended PSU wattage for a given total TDP (with 20% headroom).
   */
  static getRecommendedPsuWattage(totalTdp: number): number {
    return Math.ceil(totalTdp * 1.2 / 50) * 50; // Round up to nearest 50W
  }
}
