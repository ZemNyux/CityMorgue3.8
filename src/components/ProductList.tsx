import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from './ProductCard';
import { ProductFactory, BaseProduct, ApparelProduct, VinylProduct } from '../models/Product';
import { ProductData } from '../types';
import { RadixModal } from './RadixDialog';
import { ShoppingBag, Search, Filter, Sparkles, Check, Package, ShieldCheck, Tag } from 'lucide-react';
import { audioEngine } from '../audio/audioEngine';

export const ProductList: React.FC = () => {
  const {
    lang,
    products,
    categories,
    selectedCategory,
    setSelectedCategory,
    dispatchCart,
    addToast,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const [quickViewProduct, setQuickViewProduct] = useState<ProductData | null>(null);
  const [modalSize, setModalSize] = useState<string>('');

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesCategory =
          selectedCategory === 'all' || p.categoryId === selectedCategory;

        const cleanSearch = searchQuery.toLowerCase().trim();
        const matchesSearch =
          !cleanSearch ||
          p.name.toLowerCase().includes(cleanSearch) ||
          p.description[lang].toLowerCase().includes(cleanSearch) ||
          p.tags.some((t) => t.toLowerCase().includes(cleanSearch));

        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortOption === 'price-asc') return a.price - b.price;
        if (sortOption === 'price-desc') return b.price - a.price;
        return 0;
      });
  }, [products, selectedCategory, searchQuery, sortOption, lang]);

  const handleAddToCart = (product: BaseProduct, size?: string) => {
    dispatchCart({
      type: 'ADD_ITEM',
      product,
      quantity: 1,
      size,
    });
    addToast({
      type: 'wardog',
      title: lang === 'ru' ? 'Товар добавлен' : 'Item Added',
      message: `${product.name} ${size ? `(${size})` : ''} ${lang === 'ru' ? 'в вашей корзине' : 'in your cart'}`,
    });
  };

  const handleQuickView = (productData: ProductData) => {
    setQuickViewProduct(productData);
    setModalSize(productData.sizes.length > 0 ? productData.sizes[0] : '');
  };

  const polyModalProduct = quickViewProduct ? ProductFactory.create(quickViewProduct) : null;

  return (
    <section className="space-y-8">
      {/* Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border border-zinc-800 p-6 sm:p-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/40 border border-amber-800/50 text-amber-400 text-xs font-mono-code mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>OFFICIAL WARDOG MERCH & ARTIFACTS</span>
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl text-white tracking-wider">
            {lang === 'ru' ? 'ОФИЦИАЛЬНЫЙ МЕРЧ CITY MORGUE' : 'CITY MORGUE OFFICIAL MERCH'}
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base mt-2 leading-relaxed">
            {lang === 'ru'
              ? 'Лимитированные винтажные худи, краст-панк джинсы с нашивками ручной работы в стиле Missing Since Thursday, коллекционный винил на цветном воске и тактическая экипировка.'
              : 'Limited-edition heavyweight hoodies, hand-stitched Missing Since Thursday style crust denim, collector wax vinyl pressings, and tactical accessories.'}
          </p>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-xl text-xs font-mono-code font-bold whitespace-nowrap transition-all cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-rose-600 text-white shadow-lg shadow-rose-950/50'
              : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
          }`}
        >
          {lang === 'ru' ? 'Все товары' : 'All Products'} ({products.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs font-mono-code font-bold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-rose-600 text-white shadow-lg shadow-rose-950/50'
                : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
            }`}
          >
            {cat.getDisplayName(lang)}
          </button>
        ))}
      </div>

      {/* Search & Sort Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-zinc-900/60 p-4 rounded-xl border border-zinc-800">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={lang === 'ru' ? 'Поиск мерча, худи, винила...' : 'Search gear, hoodies, vinyl...'}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-rose-600"
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono-code">
            <Filter className="w-3.5 h-3.5 text-zinc-500" />
            <span>{lang === 'ru' ? 'Сортировка:' : 'Sort:'}</span>
          </div>
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value as 'default' | 'price-asc' | 'price-desc')}
            className="bg-zinc-950 border border-zinc-800 text-zinc-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-rose-600 cursor-pointer"
          >
            <option value="default">{lang === 'ru' ? 'По умолчанию' : 'Featured'}</option>
            <option value="price-asc">{lang === 'ru' ? 'Сначала дешевле' : 'Price: Low to High'}</option>
            <option value="price-desc">{lang === 'ru' ? 'Сначала дороже' : 'Price: High to Low'}</option>
          </select>
        </div>
      </div>

      {/* Products Grid using data.map */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" id="products-catalog-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((pData) => {
            // Polymorphic instantiation via ProductFactory
            const polyProduct = ProductFactory.create(pData);
            return (
              <ProductCard
                key={pData.id}
                product={polyProduct}
                rawData={pData}
                onAddToCart={handleAddToCart}
                onQuickView={handleQuickView}
              />
            );
          })
        ) : (
          <div className="col-span-full p-12 text-center bg-zinc-900/40 rounded-xl border border-zinc-800">
            <Package className="w-8 h-8 text-zinc-600 mx-auto mb-2" />
            <p className="text-zinc-400 text-sm">
              {lang === 'ru' ? 'В данной категории товары не найдены' : 'No products found in this category'}
            </p>
          </div>
        )}
      </div>

      {/* Quick View Radix Modal */}
      {quickViewProduct && polyModalProduct && (
        <RadixModal
          isOpen={!!quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          title={quickViewProduct.name}
          description={polyModalProduct.getProductSummary(lang)}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Modal Image */}
            <div className="aspect-square rounded-xl overflow-hidden bg-zinc-950 border border-zinc-800">
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Modal Details */}
            <div className="flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="font-heading text-3xl text-white">
                    {polyModalProduct.getFormattedPrice()}
                  </span>
                  {quickViewProduct.originalPrice && (
                    <span className="text-sm text-zinc-500 line-through">
                      ${quickViewProduct.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed bg-zinc-950 p-3.5 rounded-lg border border-zinc-800 mb-4">
                  {quickViewProduct.description[lang]}
                </p>

                {/* Polymorphic extra attributes */}
                <div className="space-y-2 text-xs font-mono-code text-zinc-400 bg-zinc-950/60 p-3 rounded-lg border border-zinc-800/80">
                  <div className="flex justify-between">
                    <span>{lang === 'ru' ? 'Тип товара' : 'Item Class'}:</span>
                    <span className="text-white capitalize">{quickViewProduct.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{lang === 'ru' ? 'Доставка' : 'Calculated Shipping'}:</span>
                    <span className="text-rose-400">${polyModalProduct.calculateShippingCost().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{lang === 'ru' ? 'Остаток на складе' : 'Stock Quantity'}:</span>
                    <span className="text-emerald-400">{quickViewProduct.stockCount} {lang === 'ru' ? 'шт.' : 'units'}</span>
                  </div>
                </div>

                {/* Size Selector if apparel */}
                {quickViewProduct.sizes.length > 0 && (
                  <div className="mt-4">
                    <label className="text-xs font-mono-code uppercase text-zinc-400 block mb-2">
                      {lang === 'ru' ? 'Выберите размер' : 'Select Size'}:
                    </label>
                    <div className="flex items-center gap-2 flex-wrap">
                      {quickViewProduct.sizes.map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setModalSize(sz)}
                          className={`px-3 py-1.5 text-xs font-mono-code rounded-lg transition-colors cursor-pointer ${
                            modalSize === sz
                              ? 'bg-rose-600 text-white font-bold shadow'
                              : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => {
                    handleAddToCart(polyModalProduct, modalSize || undefined);
                    setQuickViewProduct(null);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-heading text-lg tracking-wider transition-colors cursor-pointer shadow-lg shadow-rose-950/50"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>{lang === 'ru' ? 'ДОБАВИТЬ В КОРЗИНУ' : 'ADD TO CART'}</span>
                </button>
              </div>
            </div>
          </div>
        </RadixModal>
      )}
    </section>
  );
};
