export default class StateTransitionError extends Error {
  constructor(message: string = "") {
    super(message);
    this.name = "StateTransitionError";
    Object.setPrototypeOf(this, StateTransitionError.prototype);
  }
}
