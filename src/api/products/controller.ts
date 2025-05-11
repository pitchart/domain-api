import { Request, Response } from "express";
import { maybe } from "typescript-monads";
import { ProductCatalog } from "@game-of-techs/core/domain/repository/ProductCatalog";
import Product from "@game-of-techs/core/domain/model/Product";
import { ErrorResponse } from "@game-of-techs/api/order/responses/ErrorResponse";

export default class ProductController {
  public constructor(private readonly catalog: ProductCatalog) {}

  public async actionAll(req: Request, res: Response) {
    res.fastJson(this.catalog.getAll());
  }

  public async actionIndex(req: Request, res: Response) {
    const name: string = req.params.name;

    maybe(this.catalog.getByName(name)).tap({
      some: (product: Product) => {
        res.status(200).links({ self: product.getLink() }).fastJson(product);
      },
      none: () => {
        ErrorResponse.notFound(res);
      },
    });
  }
}
