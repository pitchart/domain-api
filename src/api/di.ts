import InMemoryOrderRepository from "@game-of-techs/infrastructure/InMemoryOrderRepository";
import OrderRepository from "@game-of-techs/core/domain/repository/OrderRepository";
import { Container, decorate, inject } from "inversify";
import OrderController from "./order/controller";
import { ShipmentService } from "@game-of-techs/core/domain/service/ShipmentService";
import StaticShipmentService from "@game-of-techs/infrastructure/ShipmentService";
import OrderCreationUseCase from "@game-of-techs/core/useCase/OrderCreationUseCase";
import { OrderApprovalUseCase } from "@game-of-techs/core/useCase/OrderApprovalUseCase";
import { OrderShipmentUseCase } from "@game-of-techs/core/useCase/OrderShipmentUseCase";
import InMemoryProductCatalog from "@game-of-techs/infrastructure/InMemoryProductCatalog";
import { ProductCatalog } from "@game-of-techs/core/domain/repository/ProductCatalog";
import ProductController from "@game-of-techs/api/products/controller";

export default function configureDI(): Container {
  const container = new Container();
  const services = {
    OrderRepository: "OrderRepository",
    ShipmentService: "ShipmentService",
    ProductCatalog: "ProductCatalog",
  };
  container
    .bind<OrderRepository>(services.OrderRepository)
    .to(InMemoryOrderRepository)
    .inSingletonScope();
  container
    .bind<ShipmentService>(services.ShipmentService)
    .to(StaticShipmentService)
    .inSingletonScope();
  container
    .bind<ProductCatalog>(services.ProductCatalog)
    .to(InMemoryProductCatalog)
    .inSingletonScope();

  decorate(inject(services.OrderRepository), OrderCreationUseCase, 0);
  decorate(inject(services.ProductCatalog), OrderCreationUseCase, 1);
  container.bind<OrderCreationUseCase>(OrderCreationUseCase).toSelf();

  decorate(inject(services.OrderRepository), OrderApprovalUseCase, 0);
  container.bind<OrderApprovalUseCase>(OrderApprovalUseCase).toSelf();

  decorate(inject(services.OrderRepository), OrderShipmentUseCase, 0);
  decorate(inject(services.ShipmentService), OrderShipmentUseCase, 1);
  container.bind<OrderShipmentUseCase>(OrderShipmentUseCase).toSelf();

  decorate(inject(OrderCreationUseCase), OrderController, 0);
  decorate(inject(OrderApprovalUseCase), OrderController, 1);
  decorate(inject(OrderShipmentUseCase), OrderController, 2);
  decorate(inject(services.OrderRepository), OrderController, 3);
  container.bind<OrderController>(OrderController).toSelf();

  decorate(inject(services.ProductCatalog), ProductController, 0);
  container.bind<ProductController>(ProductController).toSelf();

  return container;
}
