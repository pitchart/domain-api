import {Price} from "@game-of-techs/core/domain/model/Price";


describe("Price", () => {
    describe("invariants", () => {
        it("Should have a positive amount", () => {
            const action = () => new Price(-10, "EUR");
            expect(action).toThrow("Price amount must be positive, -10.00 given");
        });

        it("Should have limited amount to 500k", () => {
            const action = () => new Price(500000.01, "EUR");
            expect(action).toThrow("Price amount must be lower than or equal to 500000.00, 500000.01 given");
        });

        it("Should not add prices with different currencies", () => {
            const action = () => new Price(10, "EUR").add(new Price(10, "USD"));
            expect(action).toThrow("Can not add prices in different currencies, EUR and USD given");
        });
    });
});