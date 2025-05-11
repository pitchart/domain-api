import Order from "@game-of-techs/core/domain/model/Order";
import {
  OrderState,
  Rejected,
  Shipped,
} from "@game-of-techs/core/domain/model/OrderState";
import { Price } from "@game-of-techs/core/domain/model/Price";
import { Schema } from "express-fast-json-stringify";
import OrderItem from "@game-of-techs/core/domain/model/OrderItem";

export class OrderStatusResource {
  constructor(
    public readonly type: string,
    public readonly reason: string | null = null,
    public readonly trackingUrl: string | null = null,
  ) {}

  static fromStatus(state: OrderState): OrderStatusResource {
    return new OrderStatusResource(
      state.getStatus().toString(),
      state instanceof Rejected ? state.getReason() : null,
      state instanceof Shipped ? state.getTrackingUrl() : null,
    );
  }
}

export class OrderItemResource {
  constructor(
    public readonly name: string,
    public readonly quantity: number,
    public readonly tax: Price,
    public readonly taxedAmount: Price,
  ) {}

  public static fromItem(item: OrderItem): OrderItemResource {
    return new OrderItemResource(
      item.getProduct().getName(),
      item.getQuantity(),
      item.getTax(),
      item.getTaxedAmount(),
    );
  }
}

export class OrderResource {
  constructor(
    public readonly id: string,
    public readonly state: OrderStatusResource,
    public readonly items: OrderItemResource[],
    public readonly total: Price,
    public readonly tax: Price,
    public readonly currency: string,
  ) {}

  public static fromOrder(order: Order): OrderResource {
    return new OrderResource(
      order.getId(),
      OrderStatusResource.fromStatus(order.getState()),
      order.getItems().map(OrderItemResource.fromItem),
      order.getTotal(),
      order.getTax(),
      order.getCurrency(),
    );
  }
}

const orderDefinitions: Record<string, Schema> = {
  price: {
    type: "object",
    properties: {
      amount: { type: "number" },
      currency: { type: "string" },
    },
  },
  item: {
    type: "object",
    properties: {
      name: { type: "string" },
      quantity: { type: "integer" },
      tax: { $ref: "#/definitions/price" },
      taxedAmount: { $ref: "#/definitions/price" },
    },
  },
  state: {
    type: "object",
    anyOf: [
      {
        type: "object",
        properties: {
          // @ts-expect-error because types are badly defined ...
          type: { type: "string", enum: ["Rejected"] },
          reason: { type: "string" },
        },
      },
      {
        type: "object",
        properties: {
          // @ts-expect-error because types are badly defined ...
          type: { type: "string", enum: ["Shipped"] },
          trackingUrl: { type: "string", format: "uri" },
        },
      },
      {
        type: "object",
        properties: {
          // @ts-expect-error because types are badly defined ...
          type: { type: "string", enum: ["Created", "Approved"] },
        },
      },
    ],
  },
};
export const orderResourceSchema: Schema = {
  title: "Order Resource",
  type: "object",
  properties: {
    id: { type: "string" },
    state: {
      $ref: "#/definitions/state",
    },
    items: {
      type: "array",
      items: { anyOf: [{ $ref: "#/definitions/item" }] },
    },
    total: { $ref: "#/definitions/price" },
    tax: { $ref: "#/definitions/price" },
    currency: { type: "string" },
  },
  definitions: orderDefinitions,
};

export const orderResourcesSchema: Schema = {
  type: "array",
  items: {
    anyOf: [orderResourceSchema],
  },
  definitions: orderDefinitions,
};
