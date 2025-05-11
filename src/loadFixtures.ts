import { Container } from "inversify";
import { ProductCatalog } from "@game-of-techs/core/domain/repository/ProductCatalog";
import Category from "@game-of-techs/core/domain/model/Category";
import Product from "@game-of-techs/core/domain/model/Product";
import { Price } from "@game-of-techs/core/domain/model/Price";
import OrderRepository from "@game-of-techs/core/domain/repository/OrderRepository";
import Order from "@game-of-techs/core/domain/model/Order";
import OrderItem from "@game-of-techs/core/domain/model/OrderItem";

export function loadFixtures(container: Container) {
  const principles = new Category("API Principles", 0.2);
  const richardson = new Product(
    "richardson",
    new Price(3.56, "EUR"),
    principles,
    "Richardson Maturity Model",
    "https://martinfowler.com/articles/richardsonMaturityModel.html",
  );

  const hateoas = new Product(
    "hateoas",
    new Price(4.55, "EUR"),
    principles,
    "Hypermedia As The Engine Of the Application State",
    "https://swagger.io/docs/specification/v3_0/links/",
  );

  const arazzo = new Product(
    "arazzo",
    new Price(5.35, "EUR"),
    principles,
    "Arazzo Specification",
    "https://spec.openapis.org/arazzo/latest.html",
  );

  const amundsen = new Product(
    "amundsen",
    new Price(7.25, "EUR"),
    principles,
    "Amundsen Web API Maturity Model",
    "http://amundsen.com/talks/2016-11-apistrat-wadm/2016-11-apistrat-wadm.pdf",
  );

  const crud = new Product(
    "nouincrud",
    new Price(4.85, "EUR"),
    principles,
    "There is no U in CRUD",
    "https://jlhood.com/there-is-no-u-in-crud/",
  );

  const catalog = container.get<ProductCatalog>("ProductCatalog");
  catalog.add(crud);
  catalog.add(richardson);
  catalog.add(hateoas);
  catalog.add(amundsen);
  catalog.add(arazzo);

  const orderRepository = container.get<OrderRepository>("OrderRepository");
  orderRepository.save(new Order("EUR", new OrderItem(hateoas, 3)));
  orderRepository.save(new Order("EUR", new OrderItem(richardson, 1)));
}
