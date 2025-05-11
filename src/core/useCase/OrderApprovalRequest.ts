class OrderApprovalRequest {
  private constructor(
    private orderId: string,
    private approved: boolean,
    private reason: string = "",
  ) {}

  static approve(orderId: string) {
    return new OrderApprovalRequest(orderId, true);
  }

  static reject(orderId: string, reason: string) {
    return new OrderApprovalRequest(orderId, false, reason);
  }

  public setOrderId(orderId: string): void {
    this.orderId = orderId;
  }

  public getOrderId(): string {
    return this.orderId;
  }

  public setApproved(approved: boolean): void {
    this.approved = approved;
  }

  public isApproved(): boolean {
    return this.approved;
  }

  getReason() {
    return this.reason;
  }
}

export default OrderApprovalRequest;
