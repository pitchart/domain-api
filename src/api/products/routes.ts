import express, { Request, Response, Router } from "express";
import { Container } from "inversify";
import ProductController from "@game-of-techs/api/products/controller";
import { fastJsonSchema } from "express-fast-json-stringify";
import {
  productListSchema,
  productResourceSchema,
} from "@game-of-techs/api/products/resources/ProductResource";

function configureRoutes(container: Container): Router {
  const productController = container.get<ProductController>(ProductController);
  const router = express.Router();
  const productSchema = fastJsonSchema(productResourceSchema);
  const productsSchema = fastJsonSchema(productListSchema);

  router
    .route("/")
    .get(productsSchema, async (request: Request, response: Response) =>
      productController.actionAll(request, response),
    );

  router
    .route("/:name")
    .get(productSchema, async (request: Request, response: Response) =>
      productController.actionIndex(request, response),
    );
  return router;
}

export { configureRoutes as configureProductRoutes };
