import Product from "../model/Product";

export interface ProductCatalog {
  getByName(name: string): Product | undefined;

  add(product: Product): void;

  getAll(): Product[];
}
