import { Schema } from "express-fast-json-stringify";

const definitions: Record<string, Schema> = {
  price: {
    type: "object",
    properties: {
      amount: { type: "number" },
      currency: { type: "string" },
    },
  },
  category: {
    type: "object",
    properties: {
      name: { type: "string" },
      taxPercentage: { type: "number" },
    },
  },
};

export const productResourceSchema: Schema = {
  title: "Product Resource",
  type: "object",
  properties: {
    name: { type: "string" },
    price: { $ref: "#/definitions/price" },
    category: { $ref: "#/definitions/category" },
    description: { type: "string" },
  },
  definitions: definitions,
};

export const productListSchema: Schema = {
  type: "array",
  items: {
    anyOf: [productResourceSchema],
  },
  definitions: definitions,
};
