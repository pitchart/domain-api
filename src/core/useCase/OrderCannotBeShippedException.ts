export default class OrderCannotBeShippedException extends Error {
  constructor(message: string = "") {
    super(message);
    this.name = "OrderCannotBeShippedException";
    Object.setPrototypeOf(this, OrderCannotBeShippedException.prototype);
  }
}
