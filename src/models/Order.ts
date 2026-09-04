import { CustomerData, OrderData } from '../types';

export class OrderModel {
  public id: string;
  public items: OrderData['items'];
  public customer: CustomerData;
  public totalAmount: number;
  public discountAmount: number;
  public promoCode?: string;
  public status: 'processing' | 'confirmed' | 'shipped' | 'delivered';
  public createdAt: string;

  constructor(data: OrderData) {
    this.id = data.id;
    this.items = data.items;
    this.customer = data.customer;
    this.totalAmount = data.totalAmount;
    this.discountAmount = data.discountAmount;
    this.promoCode = data.promoCode;
    this.status = data.status;
    this.createdAt = data.createdAt;
  }

  public getStatusLabel(lang: 'ru' | 'en'): string {
    const labels = {
      processing: { ru: 'В обработке', en: 'Processing' },
      confirmed: { ru: 'Подтверждён', en: 'Confirmed' },
      shipped: { ru: 'Отправлен', en: 'Shipped' },
      delivered: { ru: 'Доставлен', en: 'Delivered' },
    };
    return labels[this.status]?.[lang] || this.status;
  }

  public getFormattedDate(lang: 'ru' | 'en'): string {
    try {
      const date = new Date(this.createdAt);
      return date.toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return this.createdAt;
    }
  }

  public getEstimatedDeliveryDays(): string {
    switch (this.status) {
      case 'processing':
        return '5-9 days';
      case 'confirmed':
        return '4-7 days';
      case 'shipped':
        return '1-3 days';
      case 'delivered':
        return 'Delivered';
    }
  }

  public static validateCustomer(customer: CustomerData): { valid: boolean; errors: Partial<Record<keyof CustomerData, string>> } {
    const errors: Partial<Record<keyof CustomerData, string>> = {};

    if (!customer.fullName || customer.fullName.trim().length < 3) {
      errors.fullName = 'Имя должно содержать минимум 3 символа';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!customer.email || !emailRegex.test(customer.email.trim())) {
      errors.email = 'Укажите корректный email (например, wardog@morgue.com)';
    }

    // Phone validation: numbers, plus, hyphens, spaces, min 8 digits
    const phoneDigits = customer.phone.replace(/\D/g, '');
    if (!customer.phone || phoneDigits.length < 8) {
      errors.phone = 'Укажите корректный телефон (минимум 8 цифр)';
    }

    if (!customer.address || customer.address.trim().length < 5) {
      errors.address = 'Укажите полный адрес доставки';
    }

    if (!customer.city || customer.city.trim().length < 2) {
      errors.city = 'Укажите город';
    }

    if (!customer.postalCode || customer.postalCode.trim().length < 3) {
      errors.postalCode = 'Укажите почтовый индекс';
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors,
    };
  }
}
