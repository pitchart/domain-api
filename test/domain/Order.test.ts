import Order from "@game-of-techs/core/domain/model/Order";
import OrderMustContainAtLeastOneItem from "@game-of-techs/core/domain/exceptions/OrderMustContainAtLeastOneItem";
import OrderItem from "@game-of-techs/core/domain/model/OrderItem";
import { aProduct } from "../doubles/builders/ProductBuilder";
import { OrderStatus } from "@game-of-techs/core/domain/model/OrderStatus";
import { Created } from "@game-of-techs/core/domain/model/OrderState";

describe("Order", () => {
  it("must contain at least one item", () => {
    expect(() => new Order("EUR")).toThrow(OrderMustContainAtLeastOneItem);
  });
  it("must have status created by default", () => {
    const order = new Order("EUR", new OrderItem(aProduct().build(), 1));

    expect(order.getState()).toBeInstanceOf(Created);
  });
});
