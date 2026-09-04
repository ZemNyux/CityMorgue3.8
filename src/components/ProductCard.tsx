import React, { useState } from 'react';
import { BaseProduct, ApparelProduct } from '../models/Product';
import { ProductData } from '../types';
import { ShoppingBag, Check, Eye, Tag, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { audioEngine } from '../audio/audioEngine';

interface ProductCardProps {
  product: BaseProduct;
  rawData: ProductData;
  onAddToCart: (product: BaseProduct, size?: string) => void;
  onQuickView: (product: ProductData) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  rawData,
  onAddToCart,
  onQuickView,
}) => {
  const { lang } = useApp();
  const [selectedSize, setSelectedSize] = useState<string>(
    product instanceof ApparelProduct && product.sizes.length > 0 ? product.sizes[0] : ''
  );
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    audioEngine.playGunCock();
    onAddToCart(product, selectedSize || undefined);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const isApparel = product instanceof ApparelProduct;

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative flex flex-col justify-between bg-zinc-900/60 border border-zinc-800 hover:border-rose-900/80 rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-rose-950/30"
    >
      {/* Top Media & Badges */}
      <div className="relative aspect-square overflow-hidden bg-zinc-950">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Quick View Floating Button */}
        <button
          type="button"
          onClick={() => onQuickView(rawData)}
          title={lang === 'ru' ? 'Быстрый просмотр' : 'Quick View'}
          className="absolute top-2.5 right-2.5 p-2 rounded-lg bg-black/70 hover:bg-rose-600 text-zinc-300 hover:text-white backdrop-blur-md transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
        >
          <Eye className="w-4 h-4" />
        </button>

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
          {rawData.isExclusive && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-600/90 text-white font-mono-code text-[10px] font-bold tracking-wider shadow">
              <Sparkles className="w-3 h-3" />
              EXCLUSIVE
            </span>
          )}
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="px-2 py-0.5 rounded bg-amber-500/90 text-zinc-950 font-mono-code text-[10px] font-black shadow">
              SAVE ${(product.originalPrice - product.price).toFixed(0)}
            </span>
          )}
        </div>

        {/* Stock status overlay if depleted */}
        {!product.isAvailable() && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
            <span className="font-heading text-xl text-rose-500 tracking-wider">
              {lang === 'ru' ? 'РАСПРОДАНО' : 'SOLD OUT'}
            </span>
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          {/* Tags */}
          <div className="flex items-center gap-1.5 flex-wrap mb-1.5">
            {product.tags.slice(0, 2).map((t, idx) => (
              <span
                key={idx}
                className="text-[10px] font-mono-code px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400"
              >
                #{t}
              </span>
            ))}
          </div>

          {/* Title */}
          <h4
            onClick={() => onQuickView(rawData)}
            className="font-heading text-lg text-white group-hover:text-rose-400 transition-colors cursor-pointer line-clamp-1"
          >
            {product.name}
          </h4>

          {/* Short Description */}
          <p className="text-xs text-zinc-400 line-clamp-2 mt-1">
            {product.description[lang]}
          </p>

          {/* Size Selector for Apparel */}
          {isApparel && (product as ApparelProduct).sizes.length > 0 && (
            <div className="mt-3">
              <label className="text-[10px] font-mono-code uppercase text-zinc-400 block mb-1">
                {lang === 'ru' ? 'Размер:' : 'Size:'}
              </label>
              <div className="flex items-center gap-1 flex-wrap">
                {(product as ApparelProduct).sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`px-2 py-0.5 text-[11px] font-mono-code rounded transition-colors cursor-pointer ${
                      selectedSize === sz
                        ? 'bg-rose-600 text-white font-bold'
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

        {/* Bottom Pricing & Add-to-cart */}
        <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-heading text-xl text-white">
                {product.getFormattedPrice()}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-zinc-500 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            <span className="text-[10px] font-mono-code text-zinc-400 block">
              {lang === 'ru' ? 'Доставка: ' : 'Ship: '} ${product.calculateShippingCost().toFixed(0)}
            </span>
          </div>

          <button
            type="button"
            id={`add-cart-${product.id}`}
            disabled={!product.isAvailable()}
            onClick={handleAdd}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              !product.isAvailable()
                ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                : justAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-rose-600 hover:bg-rose-500 text-white shadow-md shadow-rose-950/40 hover:scale-102'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>{lang === 'ru' ? 'В корзине' : 'Added'}</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>{lang === 'ru' ? 'В корзину' : 'Add'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
