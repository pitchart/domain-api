import Order from "../../src/core/domain/model/Order";
import { OrderStatus } from "../../src/core/domain/model/OrderStatus";
import ApprovedOrderCannotBeRejectedException from "../../src/core/useCase/ApprovedOrderCannotBeRejectedException";
import OrderApprovalRequest from "../../src/core/useCase/OrderApprovalRequest";

import RejectedOrderCannotBeApprovedException from "../../src/core/useCase/RejectedOrderCannotBeApprovedException";
import ShippedOrdersCannotBeChangedException from "../../src/core/useCase/ShippedOrdersCannotBeChangedException";
import TestOrderRepository from "../doubles/TestOrderRepository";
import { anOrder } from "../doubles/builders/OrderBuilder";
import { OrderApprovalUseCase } from "@game-of-techs/core/useCase/OrderApprovalUseCase";
import {
  Approved,
  Rejected,
} from "@game-of-techs/core/domain/model/OrderState";

describe("OrderApprovalUseCase", () => {
  let orderRepository: TestOrderRepository;
  let useCase: OrderApprovalUseCase;

  beforeEach(() => {
    orderRepository = new TestOrderRepository();
    useCase = new OrderApprovalUseCase(orderRepository);
  });
  it("approvedExistingOrder", () => {
    const initialOrder = anOrder().atStatus(OrderStatus.CREATED).build();
    orderRepository.addOrder(initialOrder);

    const request: OrderApprovalRequest = OrderApprovalRequest.approve(
      initialOrder.getId(),
    );

    useCase.run(request);

    const savedOrder: Order | null = orderRepository.getSavedOrder();
    expect(savedOrder?.getState()).toBeInstanceOf(Approved);
  });

  it("rejectedExistingOrder", () => {
    const initialOrder = anOrder().atStatus(OrderStatus.CREATED).build();
    orderRepository.addOrder(initialOrder);

    const request: OrderApprovalRequest = OrderApprovalRequest.reject(
      initialOrder.getId(),
      "reason",
    );

    useCase.run(request);

    const savedOrder: Order | null = orderRepository.getSavedOrder();
    expect(savedOrder?.getState()).toBeInstanceOf(Rejected);
  });

  it("cannotApproveRejectedOrder", () => {
    const initialOrder = anOrder().atStatus(OrderStatus.REJECTED).build();
    orderRepository.addOrder(initialOrder);

    const request: OrderApprovalRequest = OrderApprovalRequest.approve(
      initialOrder.getId(),
    );

    expect(() => useCase.run(request)).toThrow(
      RejectedOrderCannotBeApprovedException,
    );
    expect(orderRepository.getSavedOrder()).toBe(null);
  });

  it("cannotRejectApprovedOrder", () => {
    const initialOrder = anOrder().atStatus(OrderStatus.APPROVED).build();
    orderRepository.addOrder(initialOrder);

    const request: OrderApprovalRequest = OrderApprovalRequest.reject(
      initialOrder.getId(),
      "reason",
    );

    expect(() => useCase.run(request)).toThrow(
      ApprovedOrderCannotBeRejectedException,
    );
    expect(orderRepository.getSavedOrder()).toBe(null);
  });

  it("shippedOrdersCannotBeApproved", () => {
    const initialOrder = anOrder().atStatus(OrderStatus.SHIPPED).build();

    orderRepository.addOrder(initialOrder);

    const request: OrderApprovalRequest = OrderApprovalRequest.approve(
      initialOrder.getId(),
    );

    expect(() => useCase.run(request)).toThrow(
      ShippedOrdersCannotBeChangedException,
    );
    expect(orderRepository.getSavedOrder()).toBe(null);
  });

  it("shippedOrdersCannotBeRejected", () => {
    const initialOrder = anOrder().atStatus(OrderStatus.SHIPPED).build();
    orderRepository.addOrder(initialOrder);

    const request: OrderApprovalRequest = OrderApprovalRequest.reject(
      initialOrder.getId(),
      "reason",
    );

    expect(() => useCase.run(request)).toThrow(
      ShippedOrdersCannotBeChangedException,
    );
    expect(orderRepository.getSavedOrder()).toBe(null);
  });
});
