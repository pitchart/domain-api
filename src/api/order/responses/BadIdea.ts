export class BadIdea extends Error {
  constructor(message: string = "") {
    super(message);
    this.name = "BadIdea";
    Object.setPrototypeOf(this, BadIdea.prototype);
  }

  static doNotDelete() {
    return new BadIdea(
      "One does not simply delete an order, try to reject it instead",
    );
  }

  static doNotPost() {
    return new BadIdea(
      "One does not simply post an order resource! Provide an OrderCreationCommand",
    );
  }

  static doNotPatch() {
    return new BadIdea(
      "One does not simply patch a resource because there is no U in CRUD\n" +
        "Your API should be centered around domain objects and the business operations they provide\n" +
        "See https://jlhood.com/there-is-no-u-in-crud/",
    );
  }
}
