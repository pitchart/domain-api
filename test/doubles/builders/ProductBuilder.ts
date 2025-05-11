import {Price} from "@game-of-techs/core/domain/model/Price";
import Category from "@game-of-techs/core/domain/model/Category";
import {aCategory} from "./CategoryBuilder";
import Product from "@game-of-techs/core/domain/model/Product";

export class ProductBuilder {
    constructor(
        private name: string,
        private price: Price,
        private category: Category
    ) {
    }

    static aProduct = (): ProductBuilder => new ProductBuilder("product", new Price(5, "EUR"), aCategory().build());

    named(name: string) {
        this.name = name;
        return this;
    }

    costing(amount: number, currency: string) {
        this.price = new Price(amount, currency);
        return this;
    }

    inCategory(category: Category): this {
        this.category = category;
        return this;
    }

    build = (): Product => new Product(this.name, this.price, this.category);
}

export const aProduct = () => ProductBuilder.aProduct();