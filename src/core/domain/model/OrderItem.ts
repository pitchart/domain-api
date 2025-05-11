import Product from "./Product";
import {Price} from "@game-of-techs/core/domain/model/Price";

class OrderItem {
  private readonly product!: Product;
  private readonly quantity!: number;
  private readonly taxedAmount!: Price;
  private readonly tax!: Price;

  constructor(product: Product, quantity: number) {
    const productTax = product.getPrice().percentageOf(product.getCategory().getTaxPercentage()).round();
    this.product = product;
    this.quantity = quantity;
    this.tax = productTax.multipliedBy(quantity);
    this.taxedAmount = productTax.add(product.getPrice()).round().multipliedBy(quantity).round();
  }

  public getProduct(): Product {
    return this.product;
  }
  public getQuantity(): number {
      return this.quantity;
  }
  public getTaxedAmount(): Price {
    return this.taxedAmount;
  }
  public getTax(): Price {
    return this.tax;
  }
}

export default OrderItem;

