export default class ShippedOrdersCannotBeChangedException extends Error {
  constructor(message: string = "") {
    super(message);
    this.name = "ShippedOrdersCannotBeChangedException";
    Object.setPrototypeOf(
      this,
      ShippedOrdersCannotBeChangedException.prototype,
    );
  }
}
