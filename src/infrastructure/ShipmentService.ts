import { injectable } from "inversify";
import Order from "../core/domain/model/Order";
import { ShipmentService } from "../core/domain/service/ShipmentService";

@injectable()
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
