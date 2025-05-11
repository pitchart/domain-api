import OrderItem from "./OrderItem";
import { Price } from "@game-of-techs/core/domain/model/Price";
import Product from "@game-of-techs/core/domain/model/Product";
import OrderMustContainAtLeastOneItem from "@game-of-techs/core/domain/exceptions/OrderMustContainAtLeastOneItem";
import { Created, OrderState } from "./OrderState";
import { v4 } from "uuid";

class Order {
  private id!: string;
  private state!: OrderState;
  private readonly currency!: string;
  private readonly items!: OrderItem[];
  private total!: Price;
  private tax!: Price;

  constructor(currency: string, ...orderItems: OrderItem[]) {
    if (orderItems.length === 0) {
      throw new OrderMustContainAtLeastOneItem();
    }
    this.items = [];
    this.currency = currency;
    this.total = new Price(0, currency);
    this.tax = new Price(0, currency);
    this.state = new Created();
    this.id = v4();
    orderItems.forEach((thisItem) => {
      this.add(thisItem);
    });
  }

  static create = (currency: string, ...orderItems: OrderItem[]): Order =>
    new Order(currency, ...orderItems);

  public getId = (): string => this.id;
  public getTotal = (): Price => this.total;
  public getCurrency = (): string => this.currency;
  public getItems = (): OrderItem[] => this.items;
  public getTax = (): Price => this.tax;
  public getState = (): OrderState => this.state;

  private add(orderItem: OrderItem) {
    this.items.push(orderItem);
    this.total = this.total.add(orderItem.getTaxedAmount());
    this.tax = this.tax.add(orderItem.getTax());
  }

  public reject(reason: string): void {
    this.state = this.state.reject(reason);
  }

  public approve(): void {
    this.state = this.state.approve();
  }

  public ship(trackingUrl: string): void {
    this.state = this.state.ship(trackingUrl);
  }
}

export default Order;
