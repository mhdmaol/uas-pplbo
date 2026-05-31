// ============================================================
// Aggregate Class: PCBuild
// Merepresentasikan keranjang rakitan milik pengguna.
// getTotalPowerDraw() dan validateBuild() dihitung on-the-fly
// untuk menjaga single source of truth.
// ============================================================

import { Component } from './Component';
import { CPU } from './sub-components/CPU';
import { Motherboard } from './sub-components/Motherboard';
import { RAM } from './sub-components/RAM';
import { PSU } from './sub-components/PSU';
import { GPU } from './sub-components/GPU';
import { CompatibilityEngine } from './CompatibilityEngine';
import { CompatibilityIssue } from '../types';

export class PCBuild {
  public components: Component[] = [];

  constructor(
    public readonly buildId: string,
    public readonly userId: string,
    public name: string
  ) {}

  /** Adds a component to the build */
  addComponent(c: Component): void {
    // Remove existing component of same category to enforce one-per-slot rule
    this.components = this.components.filter(
      (existing) => existing.category !== c.category
    );
    this.components.push(c);
  }

  /** Removes a component from the build by id */
  removeComponent(c: Component): void {
    this.components = this.components.filter((existing) => existing.id !== c.id);
  }

  /** Calculates total build cost — computed dynamically */
  getTotalCost(): number {
    return this.components.reduce((sum, c) => sum + c.getPrice(), 0);
  }

  /**
   * Calculates total power draw across all components.
   * NOT stored persistently — computed on-the-fly to avoid update anomaly.
   */
  getTotalPowerDraw(): number {
    return this.components.reduce((sum, c) => sum + c.getTdp(), 0);
  }

  /**
   * Runs full compatibility validation across the build.
   * Delegates specific checks to CompatibilityEngine (Single Responsibility).
   * Returns a list of issues — NOT stored persistently.
   */
  validateBuild(): CompatibilityIssue[] {
    const issues: CompatibilityIssue[] = [];

    const cpu = this.components.find((c) => c instanceof CPU) as CPU | undefined;
    const mobo = this.components.find((c) => c instanceof Motherboard) as Motherboard | undefined;
    const ram = this.components.find((c) => c instanceof RAM) as RAM | undefined;
    const psu = this.components.find((c) => c instanceof PSU) as PSU | undefined;
    const gpu = this.components.find((c) => c instanceof GPU) as GPU | undefined;

    // ----- Required component checks -----
    if (!cpu) {
      issues.push({ type: 'error', message: 'CPU is required.', category: 'CPU' });
    }
    if (!mobo) {
      issues.push({ type: 'error', message: 'Motherboard is required.', category: 'MOBO' });
    }
    if (!ram) {
      issues.push({ type: 'error', message: 'RAM is required.', category: 'RAM' });
    }
    if (!psu) {
      issues.push({ type: 'error', message: 'PSU is required.', category: 'PSU' });
    }

    // ----- Socket Compatibility -----
    if (cpu && mobo) {
      if (!CompatibilityEngine.checkSocket(cpu, mobo)) {
        issues.push({
          type: 'error',
          message: `CPU socket (${cpu.socketType}) is incompatible with Motherboard socket (${mobo.socketType}).`,
          category: 'CPU',
        });
      }
    }

    // ----- Memory Compatibility -----
    if (ram && mobo) {
      if (!CompatibilityEngine.checkMemory(ram, mobo)) {
        issues.push({
          type: 'error',
          message: `RAM type (${ram.memoryType}) is not supported by this Motherboard (supports ${mobo.supportedMemoryType}).`,
          category: 'RAM',
        });
      }
    }

    // ----- PSU Capacity -----
    if (psu) {
      const totalTdp = this.getTotalPowerDraw();
      if (!CompatibilityEngine.validatePsuCapacity(totalTdp, psu)) {
        const recommended = CompatibilityEngine.getRecommendedPsuWattage(totalTdp);
        issues.push({
          type: 'error',
          message: `PSU (${psu.wattage}W) is insufficient. Total TDP is ${totalTdp}W — recommended minimum: ${recommended}W (includes 20% headroom).`,
          category: 'PSU',
        });
      } else {
        // Warn if utilization > 80%
        const utilization = (this.getTotalPowerDraw() / psu.wattage) * 100;
        if (utilization > 80) {
          issues.push({
            type: 'warning',
            message: `PSU is at ${utilization.toFixed(0)}% load. Consider a higher wattage PSU for longevity.`,
            category: 'PSU',
          });
        }
      }
    }

    // ----- PCIe Compatibility -----
    if (gpu && mobo) {
      if (!CompatibilityEngine.checkPcieCompatibility(gpu, mobo)) {
        issues.push({
          type: 'error',
          message: `Motherboard does not have enough PCIe lanes (${mobo.pcieLanes}) for a discrete GPU (requires x16).`,
          category: 'GPU',
        });
      }
    }

    // ----- No GPU without iGPU warning -----
    if (!gpu && cpu && !cpu.integratedGraphics) {
      issues.push({
        type: 'warning',
        message: `Selected CPU has no integrated graphics. A dedicated GPU is required for display output.`,
        category: 'GPU',
      });
    }

    return issues;
  }
}
