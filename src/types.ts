export type Language = 'ru' | 'en';

export interface Track {
  id: string;
  title: string;
  album: string;
  year: number;
  duration: number; // in seconds
  cover: string;
  bpm: number;
  key: string;
  writeLore: {
    ru: string;
    en: string;
  };
  meaning: {
    ru: string;
    en: string;
  };
  lyricsSnippet: string;
  fullLyrics: string;
  tags: string[];
  energy: number; // 1-100 for visualizer
}

export interface Album {
  id: string;
  title: string;
  year: number;
  cover: string;
  releaseDate: string;
  label: string;
  description: {
    ru: string;
    en: string;
  };
  tracks: string[]; // track ids
}

export interface MemberProfile {
  id: string;
  name: string;
  alias: string;
  role: string;
  origin: string;
  signatureStyle: string;
  photo: string;
  bio: {
    ru: string;
    en: string;
  };
  quotes: string[];
  soloEra: {
    ru: string;
    en: string;
  };
}

export interface BioChapter {
  id: string;
  period: string;
  title: {
    ru: string;
    en: string;
  };
  subtitle: {
    ru: string;
    en: string;
  };
  paragraphs: {
    ru: string[];
    en: string[];
  };
  quote?: {
    text: string;
    author: string;
  };
  image?: string;
  highlightedTracks: string[];
}

export interface TourConcert {
  id: string;
  tour: string;
  date: string;
  venue: string;
  city: string;
  country: string;
  status: 'past' | 'sold-out' | 'legendary';
  attendance: string;
  recap: {
    ru: string;
    en: string;
  };
}

export interface GallerySlide {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  category: 'concert' | 'studio' | 'backstage' | 'fan_riot';
  year: string;
  description: {
    ru: string;
    en: string;
  };
}

export interface ProductData {
  id: string;
  name: string;
  categoryId: string;
  price: number;
  originalPrice?: number;
  inStock: boolean;
  stockCount: number;
  image: string;
  sizes: string[];
  description: {
    ru: string;
    en: string;
  };
  tags: string[];
  type: 'apparel' | 'accessory' | 'vinyl' | 'patch';
  isExclusive?: boolean;
}

export interface CategoryData {
  id: string;
  name: {
    ru: string;
    en: string;
  };
  slug: string;
  description: {
    ru: string;
    en: string;
  };
  iconName: string;
}

export interface CartItemData {
  productId: string;
  quantity: number;
  selectedSize?: string;
  product?: ProductData;
}

export interface CustomerData {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  paymentMethod: 'card' | 'crypto' | 'cod';
  notes?: string;
}

export interface OrderData {
  id: string;
  items: {
    productId: string;
    productName: string;
    price: number;
    quantity: number;
    selectedSize?: string;
    image: string;
  }[];
  customer: CustomerData;
  totalAmount: number;
  discountAmount: number;
  promoCode?: string;
  status: 'processing' | 'confirmed' | 'shipped' | 'delivered';
  createdAt: string;
}
