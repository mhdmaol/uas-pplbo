import { Component } from '../Component';

export class GPU extends Component {
  constructor(
    id: string,
    brand: string,
    model: string,
    price: number,
    tdp: number,
    public readonly pcieVersion: string,
    public readonly vramGB: number,
    public readonly memoryType: string
  ) {
    super(id, 'GPU', brand, model, price, tdp);
  }

  getDetails(): string {
    return `${this.brand} ${this.model} | ${this.pcieVersion} | ${this.vramGB}GB ${this.memoryType} | TDP: ${this.tdp}W`;
  }
}
