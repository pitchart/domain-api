import OrderRepository from "@game-of-techs/core/domain/repository/OrderRepository";
import Order from "../domain/model/Order";
import { OrderStatus } from "../domain/model/OrderStatus";
import ApprovedOrderCannotBeRejectedException from "./ApprovedOrderCannotBeRejectedException";
import RejectedOrderCannotBeApprovedException from "./RejectedOrderCannotBeApprovedException";
import ShippedOrdersCannotBeChangedException from "./ShippedOrdersCannotBeChangedException";
import OrderApprovalRequest from "./OrderApprovalRequest";

export class OrderApprovalUseCase {
  constructor(private orderRepository: OrderRepository) {}

  public run(request: OrderApprovalRequest): void {
    const order = this.orderRepository.get(request.getOrderId());
    if (order instanceof Order) {
      if (request.isApproved()) {
        order.approve();
      } else {
        order.reject(request.getReason());
      }
      this.orderRepository.save(order);
    }
  }
}
