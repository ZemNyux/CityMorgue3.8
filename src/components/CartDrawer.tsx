import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Trash2, Plus, Minus, Tag, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';
import { audioEngine } from '../audio/audioEngine';

export const CartDrawer: React.FC = () => {
  const { isCartOpen, setIsCartOpen, cart, dispatchCart, lang, setActiveTab, addToast } = useApp();
  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState<{ text: string; isError: boolean } | null>(null);

  if (!isCartOpen) return null;

  const handleUpdateQty = (productId: string, newQty: number, size?: string) => {
    dispatchCart({
      type: 'UPDATE_QTY',
      productId,
      quantity: newQty,
      size,
    });
  };

  const handleRemove = (productId: string, size?: string) => {
    dispatchCart({
      type: 'REMOVE_ITEM',
      productId,
      size,
    });
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;

    audioEngine.playGunCock();
    const res = cart.applyPromoCode(promoInput);
    if (res.success) {
      dispatchCart({ type: 'APPLY_PROMO', code: promoInput });
      setPromoMessage({ text: res.message, isError: false });
      addToast({
        type: 'success',
        title: 'Promo Applied',
        message: `${res.discountPercent}% discount activated!`,
      });
      setPromoInput('');
    } else {
      setPromoMessage({ text: res.message, isError: true });
    }
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setActiveTab('checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      />

      {/* Slide Drawer */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-zinc-900 border-l border-rose-950/80 shadow-2xl flex flex-col justify-between text-zinc-100">
          {/* Top Bar */}
          <div className="p-5 border-b border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-rose-500" />
              <h3 className="font-heading text-2xl text-white tracking-wider">
                {lang === 'ru' ? 'ВАША КОРЗИНА' : 'YOUR CART'}
              </h3>
              <span className="text-xs font-mono-code px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300">
                {cart.getItemCount()}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.items.length > 0 ? (
              cart.items.map((item, idx) => (
                <div
                  key={`${item.product.id}-${item.selectedSize || 'nosize'}-${idx}`}
                  className="flex items-center gap-3.5 p-3 rounded-xl bg-zinc-950/70 border border-zinc-800"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-lg object-cover border border-zinc-800 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-heading text-base text-white truncate">
                      {item.product.name}
                    </h4>
                    {item.selectedSize && (
                      <span className="text-[11px] font-mono-code text-rose-400 bg-rose-950/60 px-1.5 py-0.5 rounded border border-rose-900/40">
                        {item.selectedSize}
                      </span>
                    )}
                    <p className="text-xs font-mono-code text-zinc-300 mt-1">
                      {item.product.getFormattedPrice()} × {item.quantity} ={' '}
                      <span className="text-white font-bold">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </p>
                  </div>

                  {/* Quantity controls */}
                  <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center border border-zinc-800 rounded-lg bg-zinc-900">
                      <button
                        type="button"
                        onClick={() =>
                          handleUpdateQty(item.product.id, item.quantity - 1, item.selectedSize)
                        }
                        className="p-1 text-zinc-400 hover:text-white transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2 text-xs font-mono-code text-white">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleUpdateQty(item.product.id, item.quantity + 1, item.selectedSize)
                        }
                        className="p-1 text-zinc-400 hover:text-white transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemove(item.product.id, item.selectedSize)}
                      className="text-zinc-500 hover:text-rose-500 transition-colors"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-zinc-500">
                <ShoppingBag className="w-12 h-12 stroke-1 mb-3 text-zinc-600" />
                <p className="text-sm font-medium text-zinc-300">
                  {lang === 'ru' ? 'Ваша корзина пуста' : 'Your cart is empty'}
                </p>
                <p className="text-xs text-zinc-500 mt-1 max-w-xs">
                  {lang === 'ru'
                    ? 'Перейдите в каталог мерча, чтобы выбрать худи, винил или кастомные нашивки'
                    : 'Explore the merch store to grab hoodies, vinyl, or custom crust patches'}
                </p>
              </div>
            )}
          </div>

          {/* Bottom Summary & Promo Form */}
          {cart.items.length > 0 && (
            <div className="p-5 border-t border-zinc-800 bg-zinc-950/90 space-y-4">
              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="space-y-1.5">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder={lang === 'ru' ? 'Промокод (SLEEZY / WARDOGS)' : 'Promo Code (SLEEZY)'}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white uppercase placeholder:normal-case placeholder-zinc-500 focus:outline-none focus:border-rose-600"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-mono-code font-bold rounded-lg transition-colors cursor-pointer"
                  >
                    {lang === 'ru' ? 'Применить' : 'Apply'}
                  </button>
                </div>
                {promoMessage && (
                  <p
                    className={`text-[11px] font-mono-code ${
                      promoMessage.isError ? 'text-rose-400' : 'text-emerald-400'
                    }`}
                  >
                    {promoMessage.text}
                  </p>
                )}
              </form>

              {/* Cost Calculations */}
              <div className="space-y-1.5 text-xs font-mono-code text-zinc-400">
                <div className="flex justify-between">
                  <span>{lang === 'ru' ? 'Сумма товаров:' : 'Subtotal:'}</span>
                  <span className="text-zinc-200">${cart.getSubtotal().toFixed(2)}</span>
                </div>
                {cart.discountPercent > 0 && (
                  <div className="flex justify-between text-emerald-400 font-bold">
                    <span>
                      {lang === 'ru' ? 'Скидка' : 'Discount'} ({cart.promoCode} -{cart.discountPercent}%):
                    </span>
                    <span>-${cart.getDiscountAmount().toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>{lang === 'ru' ? 'Расчет доставки:' : 'Est. Shipping:'}</span>
                  <span className="text-zinc-200">${cart.getShipping().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base font-heading text-white pt-2 border-t border-zinc-800">
                  <span>{lang === 'ru' ? 'ИТОГО К ОПЛАТЕ:' : 'TOTAL:'}</span>
                  <span className="text-rose-500 text-xl">${cart.getTotal().toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                type="button"
                id="checkout-proceed-btn"
                onClick={handleProceedToCheckout}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-heading text-lg tracking-wider transition-all cursor-pointer shadow-lg shadow-rose-950/60"
              >
                <span>{lang === 'ru' ? 'ПЕРЕЙТИ К ОФОРМЛЕНИЮ' : 'PROCEED TO CHECKOUT'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
