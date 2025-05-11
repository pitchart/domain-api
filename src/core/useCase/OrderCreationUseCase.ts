import { inject, injectable } from "inversify";
import Order from "../domain/model/Order";
import Product from "../domain/model/Product";
import OrderRepository from "../domain/repository/OrderRepository";
import { ProductCatalog } from "../domain/repository/ProductCatalog";
import OrderCreationCommand from "./OrderCreationCommand";
import UnknownProductException from "./UnknownProductException";
import OrderItem from "@game-of-techs/core/domain/model/OrderItem";
import InMemoryOrderRepository from "@game-of-techs/infrastructure/InMemoryOrderRepository";
import InMemoryProductCatalog from "@game-of-techs/infrastructure/InMemoryProductCatalog";

class OrderCreationUseCase {
  private readonly orderRepository: OrderRepository;
  private readonly productCatalog: ProductCatalog;

  public constructor(
    orderRepository: OrderRepository,
    productCatalog: ProductCatalog,
  ) {
    this.orderRepository = orderRepository;
    this.productCatalog = productCatalog;
  }

  public run(cart: OrderCreationCommand): string {
    const currency = "EUR";

    const orderItems: OrderItem[] = [];

    for (const cartItem of cart.getItems()) {
      const product: Product | undefined = this.productCatalog.getByName(
        cartItem.getProductName(),
      );
      if (product === undefined) {
        throw new UnknownProductException();
      }
      orderItems.push(new OrderItem(product, cartItem.getQuantity()));
    }
    const order = Order.create(currency, ...orderItems);

    this.orderRepository.save(order);
    return order.getId();
  }
}

export default OrderCreationUseCase;
