import Order from '../model/Order';

interface OrderRepository {
  save(order: Order): void;
  get(orderId: string): Order | undefined;
  all(): Order[];
  delete(order: Order): void
}

export default OrderRepository;
