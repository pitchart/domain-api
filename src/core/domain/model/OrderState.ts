import OrderCannotBeShippedException from "@game-of-techs/core/useCase/OrderCannotBeShippedException";
import { OrderStatus } from "./OrderStatus";
import ShippedOrdersCannotBeChangedException from "@game-of-techs/core/useCase/ShippedOrdersCannotBeChangedException";
import OrderCannotBeShippedTwiceException from "@game-of-techs/core/useCase/OrderCannotBeShippedTwiceException";
import ApprovedOrderCannotBeRejectedException from "@game-of-techs/core/useCase/ApprovedOrderCannotBeRejectedException";
import RejectedOrderCannotBeApprovedException from "@game-of-techs/core/useCase/RejectedOrderCannotBeApprovedException";

export abstract class OrderState {
  public abstract getStatus(): OrderStatus;

  public abstract approve(): OrderState;

  public abstract reject(reason: string): OrderState;

  public abstract ship(trackingUrl: string): OrderState;
}

export class Created extends OrderState {
  public getStatus(): OrderStatus {
    return OrderStatus.CREATED;
  }

  public approve(): OrderState {
    return new Approved();
  }

  public reject(reason: string): OrderState {
    return new Rejected(reason);
  }

  public ship(trackingUrl: string): OrderState {
    throw new OrderCannotBeShippedException();
  }
}

export class Shipped extends OrderState {
  constructor(private readonly trackingUrl: string) {
    super();
  }

  public getStatus(): OrderStatus {
    return OrderStatus.SHIPPED;
  }

  public approve(): OrderState {
    throw new ShippedOrdersCannotBeChangedException();
  }

  public reject(reason: string): OrderState {
    throw new ShippedOrdersCannotBeChangedException();
  }

  public ship(trackingUrl: string): OrderState {
    throw new OrderCannotBeShippedTwiceException();
  }

  getTrackingUrl() {
    return this.trackingUrl;
  }
}

export class Approved extends OrderState {
  public getStatus(): OrderStatus {
    return OrderStatus.APPROVED;
  }

  public approve(): OrderState {
    return this;
  }

  public reject(reason: string): OrderState {
    throw new ApprovedOrderCannotBeRejectedException();
  }

  public ship(trackingUrl: string): OrderState {
    return new Shipped(trackingUrl);
  }
}

export class Rejected extends OrderState {
  constructor(private readonly reason: string) {
    super();
  }

  public getStatus(): OrderStatus {
    return OrderStatus.REJECTED;
  }

  public approve(): OrderState {
    throw new RejectedOrderCannotBeApprovedException();
  }

  public reject(reason: string): OrderState {
    return this;
  }

  public ship(trackingUrl: string): OrderState {
    throw new OrderCannotBeShippedException();
  }

  getReason() {
    return this.reason;
  }
}
