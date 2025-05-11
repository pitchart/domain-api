class OrderShipmentRequest {
  constructor(
    private readonly orderId: string,
    private readonly trackingUrl: string,
  ) {}

  public getOrderId(): string {
    return this.orderId;
  }

  public getTrackingUrl(): string {
    return this.trackingUrl;
  }
}

export default OrderShipmentRequest;
