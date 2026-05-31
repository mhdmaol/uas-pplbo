// ============================================================
// Abstract Class: Component (Superclass)
// Kelas dasar yang menurunkan properti universal ke semua
// jenis perangkat keras.
// ============================================================

import { ComponentCategory } from '../types';

export abstract class Component {
  constructor(
    public readonly id: string,
    public readonly category: ComponentCategory,
    public readonly brand: string,
    public readonly model: string,
    public readonly price: number,
    public readonly tdp: number
  ) {}

  /** Returns a human-readable summary of the component */
  abstract getDetails(): string;

  /** Returns the component price */
  getPrice(): number {
    return this.price;
  }

  /** Returns the Thermal Design Power (TDP) in watts */
  getTdp(): number {
    return this.tdp;
  }
}
