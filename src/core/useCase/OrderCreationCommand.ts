import CartItem from "./CartItem";

class OrderCreationCommand {
  constructor(items: CartItem[]) {
    this.items = items;
  }

  private items!: CartItem[];

  public setRequests(requests: CartItem[]): void {
    this.items = requests;
  }

  public getItems(): CartItem[] {
    return this.items;
  }
}

export default OrderCreationCommand;
