import express from "express";
import dotenv from "dotenv";
import swaggerUi from "swagger-ui-express";
import fs from "fs";
import YAML from "yaml";
import { configureOrderRoutes } from "@game-of-techs/api/order/routes";
import { configureProductRoutes } from "@game-of-techs/api/products/routes";
import morgan from "morgan";
import cors from "cors";
import configureDI from "./api/di";
import { Container } from "inversify";
import { loadFixtures } from "@game-of-techs/loadFixtures";

const file = fs.readFileSync("./swagger.yaml", "utf8");
const swaggerDocument = YAML.parse(file);

dotenv.config();

const app = express();
const PORT = process.env.PORT;

const container: Container = configureDI();
loadFixtures(container);

app
  .use(express.json())
  .use(express.urlencoded({ extended: true }))
  .use(morgan("dev"))
  .use(cors({optionsSuccessStatus: 204, methods: ["PUT"]}))
  .use("/api", swaggerUi.serve, swaggerUi.setup(swaggerDocument))
  .use("/products", configureProductRoutes(container))
  .use("/orders", configureOrderRoutes(container));

app
  .listen(PORT, () => {
    console.log("Server running at PORT: ", PORT);
  })
  .on("error", (error) => {
    // gracefully handle error
    throw new Error(error.message);
  });
