import { BaseProduct, ProductFactory } from './Product';
import { CartItemData, ProductData } from '../types';

export interface CartItemModel {
  product: BaseProduct;
  quantity: number;
  selectedSize?: string;
}

export class CartModel {
  private _items: CartItemModel[] = [];
  public promoCode: string | null = null;
  public discountPercent: number = 0;

  constructor(initialItems: CartItemModel[] = []) {
    this._items = initialItems;
  }

  public get items(): ReadonlyArray<CartItemModel> {
    return this._items;
  }

  public addItem(product: BaseProduct, quantity: number = 1, size?: string): boolean {
    if (!product.isAvailable() || quantity <= 0) {
      return false;
    }

    const existingIndex = this._items.findIndex(
      (item) => item.product.id === product.id && item.selectedSize === size
    );

    if (existingIndex > -1) {
      const newQty = this._items[existingIndex].quantity + quantity;
      if (newQty <= product.stockCount) {
        this._items[existingIndex].quantity = newQty;
        return true;
      }
      return false; // exceeds available stock
    } else {
      if (quantity <= product.stockCount) {
        this._items.push({
          product,
          quantity,
          selectedSize: size,
        });
        return true;
      }
      return false;
    }
  }

  public removeItem(productId: string, size?: string): void {
    this._items = this._items.filter(
      (item) => !(item.product.id === productId && item.selectedSize === size)
    );
  }

  public updateQuantity(productId: string, quantity: number, size?: string): boolean {
    const item = this._items.find(
      (it) => it.product.id === productId && it.selectedSize === size
    );
    if (!item) return false;

    if (quantity <= 0) {
      this.removeItem(productId, size);
      return true;
    }

    if (quantity <= item.product.stockCount) {
      item.quantity = quantity;
      return true;
    }

    return false;
  }

  public clear(): void {
    this._items = [];
    this.promoCode = null;
    this.discountPercent = 0;
  }

  public getSubtotal(): number {
    return this._items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }

  public getItemCount(): number {
    return this._items.reduce((sum, item) => sum + item.quantity, 0);
  }

  public applyPromoCode(code: string): { success: boolean; discountPercent: number; message: string } {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'SLEEZY' || cleanCode === 'WARDOGS') {
      this.promoCode = cleanCode;
      this.discountPercent = 20; // 20% discount
      return { success: true, discountPercent: 20, message: 'Code accepted: 20% OFF Wardog discount applied!' };
    } else if (cleanCode === 'CITYMORGUE' || cleanCode === 'HIKARI') {
      this.promoCode = cleanCode;
      this.discountPercent = 15;
      return { success: true, discountPercent: 15, message: 'Code accepted: 15% OFF Hikari-Ultra discount!' };
    } else if (cleanCode === 'HELL13') {
      this.promoCode = cleanCode;
      this.discountPercent = 13;
      return { success: true, discountPercent: 13, message: 'Code accepted: 13% OFF Shinners discount!' };
    } else {
      return { success: false, discountPercent: 0, message: 'Invalid promo code. Try "SLEEZY" or "WARDOGS".' };
    }
  }

  public getDiscountAmount(): number {
    const subtotal = this.getSubtotal();
    return (subtotal * this.discountPercent) / 100;
  }

  public getShipping(): number {
    if (this._items.length === 0) return 0;
    // Polymorphic shipping: find the maximum shipping requirement among items in cart
    const shippingCosts = this._items.map((item) => item.product.calculateShippingCost());
    return Math.max(...shippingCosts, 5.0);
  }

  public getTotal(): number {
    const subtotal = this.getSubtotal();
    const discount = this.getDiscountAmount();
    const shipping = this.getShipping();
    return Math.max(0, subtotal - discount + shipping);
  }

  public toJSON(): CartItemData[] {
    return this._items.map((item) => ({
      productId: item.product.id,
      quantity: item.quantity,
      selectedSize: item.selectedSize,
    }));
  }

  public static fromData(saved: CartItemData[], allProducts: ProductData[]): CartModel {
    const cart = new CartModel();
    saved.forEach((item) => {
      const pData = allProducts.find((p) => p.id === item.productId);
      if (pData) {
        const polyProduct = ProductFactory.create(pData);
        cart.addItem(polyProduct, item.quantity, item.selectedSize);
      }
    });
    return cart;
  }
}
