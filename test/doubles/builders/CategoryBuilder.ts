import Category from "@game-of-techs/core/domain/model/Category";

export class CategoryBuilder {

    constructor(
        private name: string,
        private tax: number
    ) {
    }

    static aCategory(): CategoryBuilder {
        return new CategoryBuilder("category", 20);
    }

    named(name: string) {
        this.name = name;
        return this;
    }

    havingTaxPercentage(tax: number): CategoryBuilder {
        this.tax = tax;
        return this;
    }

    build() {
        return new Category(this.name, this.tax);
    }
}

export const aCategory = () => CategoryBuilder.aCategory();