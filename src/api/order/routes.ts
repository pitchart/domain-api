import express, { Request, Response } from "express";
import { Container } from "inversify";
import OrderController from "./controller";
import { fastJsonSchema } from "express-fast-json-stringify";
import {
  orderResourceSchema,
  orderResourcesSchema,
} from "@game-of-techs/api/order/resources/OrderResource";

function configureRoutes(container: Container) {
  const orderController = container.get<OrderController>(OrderController);
  const router = express.Router();
  const orderSchema = fastJsonSchema(orderResourceSchema);
  const orderListSchema = fastJsonSchema(orderResourcesSchema);

  router
    .route("/")
    .get(orderListSchema, (req: Request, res: Response) =>
      orderController.actionAll(req, res),
    )
    .post((req: Request, res: Response) =>
      orderController.actionCreate(req, res),
    );

  router
    .route("/:id")
    .get(orderSchema, (req: Request, res: Response) =>
      orderController.actionIndex(req, res),
    )
    .patch((req: Request, res: Response) =>
      orderController.actionPatch(req, res),
    )
    .delete((req: Request, res: Response) =>
      orderController.actionDelete(req, res),
    );
  router
    .route("/:id/approve")
    .patch(orderSchema, (req: Request, res: Response) =>
      orderController.actionApprove(req, res),
    );
  router
    .route("/:id/reject")
    .patch(orderSchema, (req: Request, res: Response) =>
      orderController.actionReject(req, res),
    );
  router
    .route("/:id/ship")
    .patch(orderSchema, (req: Request, res: Response) =>
      orderController.actionShip(req, res),
    );
  return router;
}

export { configureRoutes as configureOrderRoutes };
