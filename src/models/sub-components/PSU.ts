import { Component } from '../Component';

export class PSU extends Component {
  constructor(
    id: string,
    brand: string,
    model: string,
    price: number,
    tdp: number,
    public readonly wattage: number,
    public readonly formFactor: string,
    public readonly efficiencyRating: string
  ) {
    super(id, 'PSU', brand, model, price, tdp);
  }

  getDetails(): string {
    return `${this.brand} ${this.model} | ${this.wattage}W | ${this.formFactor} | ${this.efficiencyRating}`;
  }
}
