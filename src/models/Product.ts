import { ProductData } from '../types';

/**
 * Base Abstract-style Product class exhibiting OOP principles
 */
export class BaseProduct {
  public id: string;
  public name: string;
  public categoryId: string;
  public price: number;
  public originalPrice?: number;
  public inStock: boolean;
  public stockCount: number;
  public image: string;
  public description: { ru: string; en: string };
  public tags: string[];
  public type: 'apparel' | 'accessory' | 'vinyl' | 'patch';

  constructor(data: ProductData) {
    this.id = data.id;
    this.name = data.name;
    this.categoryId = data.categoryId;
    this.price = data.price;
    this.originalPrice = data.originalPrice;
    this.inStock = data.inStock && data.stockCount > 0;
    this.stockCount = data.stockCount;
    this.image = data.image;
    this.description = data.description;
    this.tags = data.tags || [];
    this.type = data.type;
  }

  public getFormattedPrice(currency: string = '$'): string {
    return `${currency}${this.price.toFixed(2)}`;
  }

  public isAvailable(): boolean {
    return this.inStock && this.stockCount > 0;
  }

  public validateStock(requestedQuantity: number): boolean {
    return this.isAvailable() && requestedQuantity <= this.stockCount;
  }

  // Polymorphic base method: will be overridden in child classes
  public calculateShippingCost(): number {
    return 7.0; // standard base shipping in USD
  }

  // Polymorphic summary method
  public getProductSummary(lang: 'ru' | 'en'): string {
    return `${this.name} - ${this.getFormattedPrice()} (${this.inStock ? (lang === 'ru' ? 'В наличии' : 'In Stock') : (lang === 'ru' ? 'Распродано' : 'Sold Out')})`;
  }
}

/**
 * Apparel Product (Hoodies, T-shirts, Jackets, MST Jeans)
 * Demonstrates inheritance and polymorphism
 */
export class ApparelProduct extends BaseProduct {
  public sizes: string[];
  public material: string;

  constructor(data: ProductData, material: string = '100% Heavyweight Cotton') {
    super(data);
    this.sizes = data.sizes.length > 0 ? data.sizes : ['S', 'M', 'L', 'XL', '2XL'];
    this.material = material;
  }

  // Polymorphic override of shipping cost (bulkier items)
  public override calculateShippingCost(): number {
    return 12.0;
  }

  // Polymorphic override of summary
  public override getProductSummary(lang: 'ru' | 'en'): string {
    const sizeStr = this.sizes.join('/');
    const prefix = lang === 'ru' ? 'Одежда' : 'Apparel';
    return `[${prefix}] ${this.name} | ${sizeStr} - ${this.getFormattedPrice()}`;
  }
}

/**
 * Vinyl & Physical Media Product
 */
export class VinylProduct extends BaseProduct {
  public rpm: number;
  public limitedEdition: boolean;

  constructor(data: ProductData, rpm: number = 33, limitedEdition: boolean = true) {
    super(data);
    this.rpm = rpm;
    this.limitedEdition = limitedEdition;
  }

  // Vinyl needs fragile packaging
  public override calculateShippingCost(): number {
    return 14.5;
  }

  public override getProductSummary(lang: 'ru' | 'en'): string {
    const badge = this.limitedEdition ? (lang === 'ru' ? 'Лимитированный винил' : 'Limited Vinyl') : 'Vinyl';
    return `[${badge}] ${this.name} (${this.rpm} RPM) - ${this.getFormattedPrice()}`;
  }
}

/**
 * Accessories & Patches (Ski masks, patches, pendants, stickers)
 */
export class AccessoryProduct extends BaseProduct {
  public isPatch: boolean;

  constructor(data: ProductData, isPatch: boolean = false) {
    super(data);
    this.isPatch = isPatch;
  }

  // Lightweight shipping
  public override calculateShippingCost(): number {
    return 5.0;
  }

  public override getProductSummary(lang: 'ru' | 'en'): string {
    const badge = this.isPatch ? (lang === 'ru' ? 'Патч' : 'Patch') : (lang === 'ru' ? 'Аксессуар' : 'Accessory');
    return `[${badge}] ${this.name} - ${this.getFormattedPrice()}`;
  }
}

/**
 * Factory pattern to instantiate polymorphic product instances
 */
export class ProductFactory {
  public static create(data: ProductData): BaseProduct {
    switch (data.type) {
      case 'apparel':
        return new ApparelProduct(data);
      case 'vinyl':
        return new VinylProduct(data);
      case 'patch':
        return new AccessoryProduct(data, true);
      case 'accessory':
      default:
        return new AccessoryProduct(data, false);
    }
  }
}
