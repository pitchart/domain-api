import Product from "../../src/core/domain/model/Product";
import { ProductCatalog } from "../../src/core/domain/repository/ProductCatalog";

class InMemoryProductCatalog implements ProductCatalog {
  private products!: Product[];

  public constructor(products: Product[]) {
    this.products = products;
  }

  public getByName(name: string): Product | undefined {
    return this.products.find(p => p.getName() === name);
  }
}

export default InMemoryProductCatalog;

