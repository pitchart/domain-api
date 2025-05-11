export default class UnknownProductException extends Error {
  constructor(message: string = "") {
    super(message);
    this.name = "UnknownProductException";
    Object.setPrototypeOf(this, UnknownProductException.prototype);
  }
}
