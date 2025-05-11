export class Price {
    private static MaxPrice: number = 500000;

    constructor(
        public readonly amount: number,
        public readonly currency: string
    ) {
        if (!Price.amountIsPositive(amount)) throw new RangeError(`Price amount must be positive, ${amount.toFixed(2)} given`);
        if (!Price.amountIsLowerThanLimit(amount)) throw new RangeError(`Price amount must be lower than or equal to ${Price.MaxPrice.toFixed(2)}, ${amount.toFixed(2)} given`);
    }

    percentageOf = (percent: number): Price => this.withAmount(this.amount * percent / 100);

    round = (): Price => this.withAmount(Math.round(this.amount * 100) / 100);

    add: (price: Price) => Price = (price: Price): Price => {
        if (!Price.currenciesAreSame(this, price)) throw Error(`Can not add prices in different currencies, ${this.currency} and ${price.currency} given`);
        return this.withAmount(this.amount + price.amount);
    };

    multipliedBy: (quantity: number) => Price = (quantity: number): Price => this.withAmount(this.amount * quantity);

    static amountIsPositive = (amount: number): boolean => amount >= 0;

    static amountIsLowerThanLimit: (amount: number) => boolean = (amount: number) => amount <= 500000;

    static currenciesAreSame: (price: Price, other: Price) => boolean = (price: Price, other: Price) => price.currency === other.currency;

    equals: (price: Price) => boolean = (price: Price): boolean => this.amount === price.amount && this.currency === price.currency;

    private withAmount = (amount1: number): Price => new Price(amount1, this.currency);
}