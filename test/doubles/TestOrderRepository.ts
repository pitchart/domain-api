import Order from '../../src/core/domain/model/Order';
import OrderRepository from '../../src/core/domain/repository/OrderRepository';

class TestOrderRepository implements OrderRepository {
  private insertedOrder: Order | null = null;
  private orders: Order[] = [];
  
  all(): Order[] {
      throw new Error('Method not implemented.');
  }
  delete(order: Order): void {
      throw new Error('Method not implemented.');
  }

  public getSavedOrder(): Order | null {
      return this.insertedOrder;
  }

  public save(order: Order): void {
      this.insertedOrder = order;
  }

  public get(orderId: string): Order | undefined {
      return this.orders.find(o => o.getId() == orderId);
  }

  public addOrder(order: Order): void {
      this.orders.push(order);
  }
}

export default TestOrderRepository;

