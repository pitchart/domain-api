import { Created } from "@game-of-techs/core/domain/model/OrderState";
import OrderRepository from "@game-of-techs/core/domain/repository/OrderRepository";
import { OrderApprovalUseCase } from "@game-of-techs/core/useCase/OrderApprovalUseCase";
import OrderCreationCommand from "@game-of-techs/core/useCase/OrderCreationCommand";
import OrderCreationUseCase from "@game-of-techs/core/useCase/OrderCreationUseCase";
import { OrderShipmentUseCase } from "@game-of-techs/core/useCase/OrderShipmentUseCase";
import { Request, Response } from "express";
import CartItem from "@game-of-techs/core/useCase/CartItem";
import OrderShipmentRequest from "@game-of-techs/core/useCase/OrderShipmentRequest";
import OrderApprovalRequest from "@game-of-techs/core/useCase/OrderApprovalRequest";
import { OrderResource } from "./resources/OrderResource";
import { catchResult, List, maybe } from "typescript-monads";
import { getLinks } from "@game-of-techs/api/order/orderStateMap";

import { BadIdea } from "@game-of-techs/api/order/responses/BadIdea";
import { ErrorResponse } from "@game-of-techs/api/order/responses/ErrorResponse";

export default class OrderController {
  public constructor(
    private readonly orderCreationUseCase: OrderCreationUseCase,
    private readonly orderApprovalUseCase: OrderApprovalUseCase,
    private readonly orderShipmentUseCase: OrderShipmentUseCase,
    private readonly orderRepository: OrderRepository,
  ) {}

  public async actionAll(req: Request, res: Response) {
    const orders = List.from(this.orderRepository.all())
      .map((order) => OrderResource.fromOrder(order))
      .toArray();
    res.fastJson(orders);
  }

  public async actionIndex(req: Request, res: Response) {
    maybe(this.orderRepository.get(req.params.id))
      .map((order) => OrderResource.fromOrder(order))
      .tap({
        some: (order) => {
          res.links(getLinks(order.state.type, order.id)).fastJson(order);
        },
        none: () => ErrorResponse.notFound(res),
      });
  }

  public async actionCreate(req: Request, res: Response) {
    maybe(req.body.requests)
      .map((requests: { quantity: number; productName: string }[]) =>
        requests.map((item) => new CartItem(item.quantity, item.productName)),
      )
      .filter((items: CartItem[]) => items.length > 0)
      .map((items: CartItem[]) => new OrderCreationCommand(items))
      .toResult(BadIdea.doNotPost())
      .map((command: OrderCreationCommand) =>
        this.orderCreationUseCase.run(command),
      )
      .tap({
        ok: (id: string) => {
          const links = getLinks(Created.name, id);
          res
            .status(201)
            .setHeader("Content-Location", links.self)
            .links(links)
            .json({ id: id, _links: links });
        },
        fail: (error: Error) => {
          res.status(400).json({ error: error.message });
        },
      });
  }

  public async actionApprove(req: Request, res: Response) {
    catchResult<string, Error>(() => {
      const command = OrderApprovalRequest.approve(req.params.id);
      this.orderApprovalUseCase.run(command);
      return command.getOrderId();
    }).tap({
      ok: (id) => {
        maybe(this.orderRepository.get(id))
          .map(OrderResource.fromOrder)
          .tap({
            some: (order) =>
              res.links(getLinks(order.state.type, order.id)).fastJson(order),
            none: () => ErrorResponse.notFound(res),
          });
      },
      fail: (error: Error) => ErrorResponse.forbidden(res, error),
    });
  }

  public async actionReject(req: Request, res: Response) {
    catchResult<string, Error>(() => {
      const command = OrderApprovalRequest.reject(
        req.params.id,
        req.body.reason,
      );
      this.orderApprovalUseCase.run(command);
      return command.getOrderId();
    }).tap({
      ok: (id) => {
        maybe(this.orderRepository.get(id))
          .map(OrderResource.fromOrder)
          .tap({
            some: (order) =>
              res.links(getLinks(order.state.type, order.id)).fastJson(order),
            none: () => ErrorResponse.notFound(res),
          });
      },
      fail: (error: Error) => ErrorResponse.forbidden(res, error),
    });
  }

  public async actionShip(req: Request, res: Response) {
    catchResult<string, Error>(() => {
      const command = new OrderShipmentRequest(
        req.params.id,
        req.body.trackingUrl,
      );
      this.orderShipmentUseCase.run(command);
      return command.getOrderId();
    }).tap({
      ok: (id) => {
        maybe(this.orderRepository.get(id))
          .map(OrderResource.fromOrder)
          .tap({
            some: (order) =>
              res.links(getLinks(order.state.type, order.id)).fastJson(order),
            none: () => ErrorResponse.notFound(res),
          });
      },
      fail: (error: Error) => ErrorResponse.forbidden(res, error),
    });
  }

  public async actionDelete(req: Request, res: Response) {
    maybe(this.orderRepository.get(req.params.id))
      .map(OrderResource.fromOrder)
      .tap({
        some: (order) => {
          const links = getLinks(order.state.type, order.id);
          return ErrorResponse.forbidden(res, BadIdea.doNotDelete())
            .setHeader("Location", links.reject)
            .links(links);
        },
        none: () => ErrorResponse.notFound(res),
      });
  }

  public async actionPatch(req: Request, res: Response) {
    maybe(this.orderRepository.get(req.params.id))
      .map(OrderResource.fromOrder)
      .tap({
        some: (order) =>
          ErrorResponse.forbidden(res, BadIdea.doNotPatch())
            .links(getLinks(order.state.type, order.id)),
        none: () => ErrorResponse.notFound(res),
      });
  }
}
