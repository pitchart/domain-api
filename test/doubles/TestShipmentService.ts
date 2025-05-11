import Order from "../../src/core/domain/model/Order";
import { ShipmentService } from "../../src/core/domain/service/ShipmentService";

class TestShipmentService implements ShipmentService {
  private shippedOrder: Order | null = null;

  public getShippedOrder(): Order | null {
    return this.shippedOrder;
  }

  public ship(order: Order): void {
    this.shippedOrder = order;
  }
}

export default TestShipmentService;
