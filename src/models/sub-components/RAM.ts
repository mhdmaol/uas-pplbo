import { Component } from '../Component';

export class RAM extends Component {
  constructor(
    id: string,
    brand: string,
    model: string,
    price: number,
    tdp: number,
    public readonly memoryType: string,
    public readonly capacityGB: number,
    public readonly speedMHz: number
  ) {
    super(id, 'RAM', brand, model, price, tdp);
  }

  getDetails(): string {
    return `${this.brand} ${this.model} | ${this.memoryType} | ${this.capacityGB}GB | ${this.speedMHz}MHz | TDP: ${this.tdp}W`;
  }
}
