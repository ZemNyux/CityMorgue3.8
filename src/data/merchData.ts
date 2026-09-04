import { CategoryData, ProductData } from '../types';

export const CATEGORIES_DATA: CategoryData[] = [
  {
    id: 'apparel',
    slug: 'apparel',
    name: { ru: 'Худи & Одежда', en: 'Apparel & Hoodies' },
    description: {
      ru: 'Тяжелый винтажный хлопок, состаренная ткань, фирменные принты и оверсайз крой.',
      en: 'Heavyweight vintage cotton, distressed washes, official logos, and oversized boxy fit.'
    },
    iconName: 'Shirt'
  },
  {
    id: 'vinyl',
    slug: 'vinyl',
    name: { ru: 'Винил & Музыка', en: 'Vinyl & Media' },
    description: {
      ru: 'Ограниченные тиражи виниловых пластинок на цветном воске и коллекционные бокс-сеты.',
      en: 'Limited-edition colored wax vinyl pressings and deluxe collector boxsets.'
    },
    iconName: 'Disc'
  },
  {
    id: 'patches',
    slug: 'patches',
    name: { ru: 'Патчи & MST Джинсы', en: 'Patches & MST Denim' },
    description: {
      ru: 'Нашивки ручной работы в стиле Missing Since Thursday для кастомизации краст-панк штанов.',
      en: 'Hand-stitched crust punk patches inspired by Missing Since Thursday custom jeans.'
    },
    iconName: 'Scissors'
  },
  {
    id: 'accessories',
    slug: 'accessories',
    name: { ru: 'Аксессуары & Маски', en: 'Accessories & Masks' },
    description: {
      ru: 'Тактические балаклавы, цепи с собачьими жетонами, шипованные чокеры и зажигалки.',
      en: 'Tactical balaclavas, dog-tag chains, spiked leather collars, and lifestyle accessories.'
    },
    iconName: 'Shield'
  }
];

export const INITIAL_PRODUCTS_DATA: ProductData[] = [
  {
    id: 'prod-wardog-hoodie',
    name: 'City Morgue "Wardogs" Heavyweight Hoodie',
    categoryId: 'apparel',
    price: 85,
    originalPrice: 100,
    inStock: true,
    stockCount: 18,
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    description: {
      ru: 'Премиальное плотное худи плотностью 480 г/м². Выстиранный черный цвет с эффектом состаренности, вышивка "Wardogs" на капюшоне и принт с оскаленным питбулем на спине.',
      en: 'Heavyweight 480 GSM fleece hoodie in vintage acid-washed black. Features embroidered "Wardogs" script on the hood and brutal snarling pitbull back print.'
    },
    tags: ['Bestseller', 'Heavyweight', 'Limited'],
    type: 'apparel',
    isExclusive: true
  },
  {
    id: 'prod-mst-jeans',
    name: 'Missing Since Thursday Custom Patch Denim',
    categoryId: 'patches',
    price: 220,
    originalPrice: 260,
    inStock: true,
    stockCount: 5,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop',
    sizes: ['30/32', '32/32', '34/32', '36/32'],
    description: {
      ru: 'Культовые черные джинсы, полностью покрытые десятками вручную пришитых нашивок (Slipknot, Horror, City Morgue, MST) с белой контрастной строчкой.',
      en: 'Iconic black crust-punk jeans layered with authentic hand-stitched horror and metal patches with heavy contrast thread work. The ultimate ZillaKami signature look.'
    },
    tags: ['Rare', 'Handmade', 'MST Style'],
    type: 'apparel',
    isExclusive: true
  },
  {
    id: 'prod-toxic-tee',
    name: 'Toxic Boogaloo Distressed Acid Wash Tee',
    categoryId: 'apparel',
    price: 45,
    inStock: true,
    stockCount: 32,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop',
    sizes: ['S', 'M', 'L', 'XL'],
    description: {
      ru: 'Футболка из вареного хлопка с токсично-желтым радиоактивным принтом черепа и рваными краями по вороту.',
      en: 'Acid-washed 100% combed cotton tee featuring neon radioactive hazard skull graphic and micro-distressed hems.'
    },
    tags: ['Toxic', 'Acid Wash'],
    type: 'apparel'
  },
  {
    id: 'prod-vinyl-vol1',
    name: 'Vol 1: Hell or High Water [Blood Splatter Vinyl LP]',
    categoryId: 'vinyl',
    price: 38,
    originalPrice: 45,
    inStock: true,
    stockCount: 14,
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=800&auto=format&fit=crop',
    sizes: ['12" LP'],
    description: {
      ru: 'Культовый дебютник на полупрозрачном тяжелом виниле с алыми брызгами крови. Включает разворотный буклет с архивными фотографиями 2018 года.',
      en: 'Debut masterpiece pressed on heavyweight 180g translucent red-splatter wax. Includes full-color gatefold sleeve and unseen studio polaroids.'
    },
    tags: ['Vinyl', 'Blood Splatter', 'Collector'],
    type: 'vinyl',
    isExclusive: true
  },
  {
    id: 'prod-vinyl-mba-box',
    name: 'My Bloody America Deluxe Boxset [2xLP + Zine + Dogtags]',
    categoryId: 'vinyl',
    price: 75,
    inStock: true,
    stockCount: 8,
    image: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?q=80&w=800&auto=format&fit=crop',
    sizes: ['Collector Box'],
    description: {
      ru: 'Коллекционный деревянный бокссет в память о финальном альбоме дуэта: двойной мраморный винил, 64-страничный артбук с историей тура и армейские жетоны с гравировкой.',
      en: 'The definitive memorial boxset: double marble vinyl, 64-page farewell tour zine, and engraved stainless steel City Morgue military dog tags.'
    },
    tags: ['Boxset', 'Farewell Edition'],
    type: 'vinyl',
    isExclusive: true
  },
  {
    id: 'prod-patch-pack',
    name: 'City Morgue DIY Canvas Patches Pack (12 Pieces)',
    categoryId: 'patches',
    price: 28,
    originalPrice: 35,
    inStock: true,
    stockCount: 45,
    image: 'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?q=80&w=800&auto=format&fit=crop',
    sizes: ['One Size'],
    description: {
      ru: 'Набор из 12 плотных брезентовых нашивок с трафаретной печатью для самостоятельного пришивания на джинсы, куртки и рюкзаки.',
      en: 'Pack of 12 heavy-duty raw canvas screen-printed patches ready for custom hand-stitching on denim, battle jackets, and backpacks.'
    },
    tags: ['DIY', 'Patches', 'Wardog Gear'],
    type: 'patch'
  },
  {
    id: 'prod-ski-mask',
    name: 'SosMula 2200 Spiked Tactical Balaclava',
    categoryId: 'accessories',
    price: 32,
    inStock: true,
    stockCount: 20,
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop',
    sizes: ['Universal'],
    description: {
      ru: 'Тактическая трикотажная балаклава на 3 отверстия с металлическими коническими шипами на макушке и вышивкой "SLEEZY" красной нитью.',
      en: 'Tactical 3-hole ribbed knit ski mask adorned with screw-back metal cone spikes and blood-red "SLEEZY" embroidery.'
    },
    tags: ['Sleezy', 'Tactical', 'Mosh Ready'],
    type: 'accessory'
  },
  {
    id: 'prod-dogtag-chain',
    name: 'City Morgue Heavy Steel Dog-Tag Chain',
    categoryId: 'accessories',
    price: 25,
    inStock: true,
    stockCount: 30,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
    sizes: ['60cm Chain'],
    description: {
      ru: 'Массивная цепочка из хирургической стали 316L с двумя армейскими жетонами: личный номер бойца "Hikari-Ultra" и цитата "Paved in Hell".',
      en: 'Solid 316L surgical stainless steel ball chain with dual military-spec dog tags etched with Hikari-Ultra serials and "Paved in Hell".'
    },
    tags: ['Steel', 'Jewelry', 'Dog Tags'],
    type: 'accessory'
  }
];
