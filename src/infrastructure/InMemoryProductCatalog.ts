import { injectable } from "inversify";
import Product from "../../src/core/domain/model/Product";
import { ProductCatalog } from "../../src/core/domain/repository/ProductCatalog";

@injectable()
class InMemoryProductCatalog implements ProductCatalog {
  private products!: Product[];

  public constructor(products: Product[] = []) {
    this.products = products;
  }

  public getAll(): Product[] {
    return this.products;
  }

  public getByName(name: string): Product | undefined {
    return this.products.find((p) => p.getName() === name);
  }

  public add(product: Product): void {
    this.products.push(product);
  }
}

export default InMemoryProductCatalog;
