export default class RejectedOrderCannotBeApprovedException extends Error {
  constructor(message: string = "") {
    super(message);
    this.name = "RejectedOrderCannotBeApprovedException";
    Object.setPrototypeOf(
      this,
      RejectedOrderCannotBeApprovedException.prototype,
    );
  }
}
