import Order from "../../src/core/domain/model/Order";
import { OrderStatus } from "../../src/core/domain/model/OrderStatus";
import { ProductCatalog } from "../../src/core/domain/repository/ProductCatalog";
import OrderCreationUseCase from "../../src/core/useCase/OrderCreationUseCase";
import CartItem from "@game-of-techs/core/useCase/CartItem";
import OrderCreationCommand from "@game-of-techs/core/useCase/OrderCreationCommand";
import UnknownProductException from "../../src/core/useCase/UnknownProductException";
import InMemoryProductCatalog from "../doubles/InMemoryProductCatalog";
import TestOrderRepository from "../doubles/TestOrderRepository";
import { Price } from "@game-of-techs/core/domain/model/Price";
import { aCategory } from "../doubles/builders/CategoryBuilder";
import { aProduct } from "../doubles/builders/ProductBuilder";
import { Created } from "@game-of-techs/core/domain/model/OrderState";

describe("OrderApprovalUseCase", () => {
  const orderRepository: TestOrderRepository = new TestOrderRepository();
  const food = aCategory().named("food").havingTaxPercentage(10).build();

  const productCatalog: ProductCatalog = new InMemoryProductCatalog([
    aProduct().named("salad").costing(3.56, "EUR").inCategory(food).build(),
    aProduct().named("tomato").costing(4.65, "EUR").inCategory(food).build(),
  ]);

  const useCase: OrderCreationUseCase = new OrderCreationUseCase(
    orderRepository,
    productCatalog,
  );

  it("sellMultipleItems", () => {
    const saladRequest: CartItem = new CartItem(2, "salad");

    const tomatoRequest: CartItem = new CartItem(2, "tomato");

    const request: OrderCreationCommand = new OrderCreationCommand();
    request.setRequests([]);
    request.getItems().push(saladRequest);
    request.getItems().push(tomatoRequest);

    useCase.run(request);

    const insertedOrder: Order | null = orderRepository.getSavedOrder();
    expect(insertedOrder?.getState()).toBeInstanceOf(Created);
    expect(
      insertedOrder?.getTotal().equals(new Price(23.2, "EUR")),
    ).toBeTruthy();
    expect(insertedOrder?.getTax().equals(new Price(2.13, "EUR"))).toBeTruthy();
    expect(insertedOrder?.getCurrency()).toBe("EUR");
    expect(insertedOrder?.getItems().length).toBe(2);
    expect(insertedOrder?.getItems()[0].getProduct().getName()).toBe("salad");
    expect(
      insertedOrder
        ?.getItems()[0]
        .getProduct()
        .getPrice()
        .equals(new Price(3.56, "EUR")),
    ).toBeTruthy();
    expect(insertedOrder?.getItems()[0].getQuantity()).toBe(2);
    expect(
      insertedOrder
        ?.getItems()[0]
        .getTaxedAmount()
        .equals(new Price(7.84, "EUR")),
    ).toBeTruthy();
    expect(
      insertedOrder?.getItems()[0].getTax().equals(new Price(0.72, "EUR")),
    ).toBeTruthy();
    expect(insertedOrder?.getItems()[1].getProduct().getName()).toBe("tomato");
    expect(
      insertedOrder
        ?.getItems()[1]
        .getProduct()
        .getPrice()
        .equals(new Price(4.65, "EUR")),
    ).toBeTruthy();
    expect(insertedOrder?.getItems()[1].getQuantity()).toBe(3);
    expect(
      insertedOrder
        ?.getItems()[1]
        .getTaxedAmount()
        .equals(new Price(15.36, "EUR")),
    ).toBeTruthy();
    expect(
      insertedOrder?.getItems()[1].getTax().equals(new Price(1.41, "EUR")),
    ).toBeTruthy();
  });

  it("unknownProduct", () => {
    const request: OrderCreationCommand = new OrderCreationCommand();
    request.setRequests([]);
    const unknownProductRequest: CartItem = new CartItem(4, "unknown product");

    request.getItems().push(unknownProductRequest);

    expect(() => useCase.run(request)).toThrow(UnknownProductException);
  });
});
