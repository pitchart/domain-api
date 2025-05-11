import {OrderStatus} from "@game-of-techs/core/domain/model/OrderStatus";
import order from "@game-of-techs/core/domain/model/Order";
import Order from "@game-of-techs/core/domain/model/Order";
import OrderItem from "@game-of-techs/core/domain/model/OrderItem";
import {aProduct} from "./ProductBuilder";
import { v4 } from "uuid";
export class OrderBuilder {
    private status: OrderStatus = OrderStatus.CREATED;
    private id: string = v4();
    private currency = "EUR";
    private items = [new OrderItem(aProduct().build(), 1)];

    static anOrder(): OrderBuilder {
        return new OrderBuilder();
    }

    atStatus(status: OrderStatus): OrderBuilder {
        this.status = status;
        return this;
    }

    build(): order {
        const order = Order.create(this.currency, ...this.items);
        this.defineStatus(order);
        return order;
    }

    private defineStatus(order: Order)
    {
        switch (this.status)
        {
            case OrderStatus.REJECTED:
                order.reject();
                break;
            case OrderStatus.APPROVED:
                order.approve();
                break;
            case OrderStatus.SHIPPED:
                order.approve();
                order.ship();
                break;
        }
    }
}

export function anOrder() {
    return OrderBuilder.anOrder();
}