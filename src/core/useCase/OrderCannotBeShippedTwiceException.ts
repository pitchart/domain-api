export default class OrderCannotBeShippedTwiceException extends Error {
  constructor(message: string = "") {
    super(message);
    this.name = "OrderCannotBeShippedTwiceException";
    Object.setPrototypeOf(this, OrderCannotBeShippedTwiceException.prototype);
  }
}
