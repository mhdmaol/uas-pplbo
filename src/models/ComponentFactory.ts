// ============================================================
// Component Factory
// Converts IComponent (plain data) into domain model instances.
// Used before calling CompatibilityEngine static methods.
// ============================================================

import { IComponent, CPUSpec, MotherboardSpec, RAMSpec, PSUSpec, GPUSpec } from '../types';
import { Component } from './Component';
import { CPU } from './sub-components/CPU';
import { Motherboard } from './sub-components/Motherboard';
import { RAM } from './sub-components/RAM';
import { PSU } from './sub-components/PSU';
import { GPU } from './sub-components/GPU';

export class ComponentFactory {
  static create(data: IComponent): Component {
    switch (data.category) {
      case 'CPU': {
        const spec = data.specifications as CPUSpec;
        return new CPU(
          data.id, data.brand, data.model, data.price, data.tdp,
          spec.socketType, spec.coreCount, spec.integratedGraphics
        );
      }
      case 'MOBO': {
        const spec = data.specifications as MotherboardSpec;
        return new Motherboard(
          data.id, data.brand, data.model, data.price, data.tdp,
          spec.socketType, spec.chipset, spec.formFactor,
          spec.supportedMemoryType, spec.pcieLanes
        );
      }
      case 'RAM': {
        const spec = data.specifications as RAMSpec;
        return new RAM(
          data.id, data.brand, data.model, data.price, data.tdp,
          spec.memoryType, spec.capacityGB, spec.speedMHz
        );
      }
      case 'PSU': {
        const spec = data.specifications as PSUSpec;
        return new PSU(
          data.id, data.brand, data.model, data.price, data.tdp,
          spec.wattage, spec.formFactor, spec.efficiencyRating
        );
      }
      case 'GPU': {
        const spec = data.specifications as GPUSpec;
        return new GPU(
          data.id, data.brand, data.model, data.price, data.tdp,
          spec.pcieVersion, spec.vramGB, spec.memoryType
        );
      }
      default:
        throw new Error(`Unknown component category: ${(data as IComponent).category}`);
    }
  }

  /** Creates multiple component instances from array */
  static createMany(data: IComponent[]): Component[] {
    return data.map((d) => ComponentFactory.create(d));
  }
}
