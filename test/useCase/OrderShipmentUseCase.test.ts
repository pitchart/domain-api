import OrderShipmentRequest from "@game-of-techs/core/useCase/OrderShipmentRequest";
import Order from "../../src/core/domain/model/Order";
import { OrderStatus } from "../../src/core/domain/model/OrderStatus";
import OrderCannotBeShippedException from "../../src/core/useCase/OrderCannotBeShippedException";
import OrderCannotBeShippedTwiceException from "../../src/core/useCase/OrderCannotBeShippedTwiceException";
import { OrderShipmentUseCase } from "../../src/core/useCase/OrderShipmentUseCase";
import TestOrderRepository from "../doubles/TestOrderRepository";
import TestShipmentService from "../doubles/TestShipmentService";
import { anOrder } from "../doubles/builders/OrderBuilder";
import { Shipped } from "@game-of-techs/core/domain/model/OrderState";

describe("OrderShipmentUseCase", () => {
  let orderRepository: TestOrderRepository;
  let shipmentService: TestShipmentService;
  let useCase: OrderShipmentUseCase;

  beforeEach(() => {
    orderRepository = new TestOrderRepository();
    shipmentService = new TestShipmentService();
    useCase = new OrderShipmentUseCase(orderRepository, shipmentService);
  });

  it("shipApprovedOrder", () => {
    const initialOrder: Order = anOrder()
      .atStatus(OrderStatus.APPROVED)
      .build();
    orderRepository.addOrder(initialOrder);

    const request: OrderShipmentRequest = new OrderShipmentRequest(
      initialOrder.getId(),
      "tracking url",
    );

    useCase.run(request);

    expect(orderRepository.getSavedOrder()?.getState()).toBeInstanceOf(Shipped);
    expect(shipmentService.getShippedOrder()).toBe(initialOrder);
  });

  it("createdOrdersCannotBeShipped", () => {
    const initialOrder: Order = anOrder().atStatus(OrderStatus.CREATED).build();
    orderRepository.addOrder(initialOrder);

    const request: OrderShipmentRequest = new OrderShipmentRequest(
      initialOrder.getId(),
      "tracking url",
    );

    expect(() => useCase.run(request)).toThrow(OrderCannotBeShippedException);
    expect(orderRepository.getSavedOrder()).toBe(null);
    expect(shipmentService.getShippedOrder()).toBe(null);
  });

  it("rejectedOrdersCannotBeShipped", () => {
    const initialOrder: Order = anOrder()
      .atStatus(OrderStatus.REJECTED)
      .build();
    orderRepository.addOrder(initialOrder);

    const request: OrderShipmentRequest = new OrderShipmentRequest(
      initialOrder.getId(),
      "tracking url",
    );

    expect(() => useCase.run(request)).toThrow(OrderCannotBeShippedException);
    expect(orderRepository.getSavedOrder()).toBe(null);
    expect(shipmentService.getShippedOrder()).toBe(null);
  });

  it("shippedOrdersCannotBeShippedAgain", () => {
    const initialOrder: Order = anOrder().atStatus(OrderStatus.SHIPPED).build();
    orderRepository.addOrder(initialOrder);

    const request: OrderShipmentRequest = new OrderShipmentRequest(
      initialOrder.getId(),
      "tracking url",
    );

    expect(() => useCase.run(request)).toThrow(
      OrderCannotBeShippedTwiceException,
    );
    expect(orderRepository.getSavedOrder()).toBe(null);
    expect(shipmentService.getShippedOrder()).toBe(null);
  });
});
