export default class ApprovedOrderCannotBeRejectedException extends Error {
  constructor(message: string = "") {
    super(message);
    this.name = "ApprovedOrderCannotBeRejectedException";
    Object.setPrototypeOf(
      this,
      ApprovedOrderCannotBeRejectedException.prototype,
    );
  }
}
