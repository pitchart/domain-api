import Order from "@game-of-techs/core/domain/model/Order";
import OrderRepository from "@game-of-techs/core/domain/repository/OrderRepository";

class InMemoryOrderRepository implements OrderRepository {
  private orders: Order[] = [];

  public get(orderId: string): Order | undefined {
    return this.orders.find((o) => o.getId() == orderId);
  }

  public delete(order: Order): void {
    this.orders = this.orders.filter((o) => o.getId() != order.getId());
  }

  public save(order: Order): void {
    this.orders.push(order);
  }

  public all(): Order[] {
    return this.orders;
  }
}

export default InMemoryOrderRepository;
