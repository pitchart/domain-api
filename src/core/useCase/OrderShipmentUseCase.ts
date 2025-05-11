import OrderRepository from "@game-of-techs/core/domain/repository/OrderRepository";
import { ShipmentService } from "@game-of-techs/core/domain/service/ShipmentService";
import OrderShipmentRequest from "./OrderShipmentRequest";
import Order from "@game-of-techs/core/domain/model/Order";
import orderCreationCommand from "@game-of-techs/core/useCase/OrderCreationCommand";

export class OrderShipmentUseCase {
  constructor(
    private orderRepository: OrderRepository,
    private shipmentService: ShipmentService,
  ) {}

  public run(request: OrderShipmentRequest): void {
    const order = this.orderRepository.get(request.getOrderId());

    if (order instanceof Order) {
      order.ship(request.getTrackingUrl());
      this.shipmentService.ship(order);
      this.orderRepository.save(order);
    }
  }
}
