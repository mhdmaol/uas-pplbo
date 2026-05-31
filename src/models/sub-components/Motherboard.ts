import { Component } from '../Component';

export class Motherboard extends Component {
  constructor(
    id: string,
    brand: string,
    model: string,
    price: number,
    tdp: number,
    public readonly socketType: string,
    public readonly chipset: string,
    public readonly formFactor: string,
    public readonly supportedMemoryType: string,
    public readonly pcieLanes: number
  ) {
    super(id, 'MOBO', brand, model, price, tdp);
  }

  getDetails(): string {
    return `${this.brand} ${this.model} | Socket: ${this.socketType} | Chipset: ${this.chipset} | ${this.formFactor} | ${this.supportedMemoryType} | ${this.pcieLanes} PCIe Lanes`;
  }
}
