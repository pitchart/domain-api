import Category from "./Category";
import { Price } from "@game-of-techs/core/domain/model/Price";

class Product {
  constructor(
    private readonly name: string,
    private readonly price: Price,
    private readonly category: Category,
    private readonly description: string = "",
    private readonly link: string = "",
  ) {}

  public getName = (): string => this.name;
  public getPrice = (): Price => this.price;
  public getCategory = (): Category => this.category;
  public getDescription = (): string => this.description;
  public getLink = (): string => this.link;
}

export default Product;
