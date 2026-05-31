import { Component } from '../Component';

export class CPU extends Component {
  constructor(
    id: string,
    brand: string,
    model: string,
    price: number,
    tdp: number,
    public readonly socketType: string,
    public readonly coreCount: number,
    public readonly integratedGraphics: boolean
  ) {
    super(id, 'CPU', brand, model, price, tdp);
  }

  getDetails(): string {
    const igpu = this.integratedGraphics ? 'Yes' : 'No';
    return `${this.brand} ${this.model} | Socket: ${this.socketType} | ${this.coreCount} Cores | iGPU: ${igpu} | TDP: ${this.tdp}W`;
  }
}
