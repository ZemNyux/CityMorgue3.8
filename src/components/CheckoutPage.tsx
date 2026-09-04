import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CustomerData } from '../types';
import { OrderModel } from '../models/Order';
import { ShieldCheck, CreditCard, Coins, Truck, CheckCircle2, AlertCircle, ArrowLeft, Lock, ShoppingBag } from 'lucide-react';
import { audioEngine } from '../audio/audioEngine';

export const CheckoutPage: React.FC = () => {
  const { lang, cart, createOrder, setActiveTab } = useApp();

  // Two-way binding form state via useState
  const [formData, setFormData] = useState<CustomerData>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'card',
    notes: '',
  });

  const [agreeTerms, setAgreeTerms] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof CustomerData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrderId, setCompletedOrderId] = useState<string | null>(null);

  // Form field change handler
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for edited field
    if (fieldErrors[name as keyof CustomerData]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  // Submit handler with try-catch-finally error handling
  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!agreeTerms) {
      alert(lang === 'ru' ? 'Необходимо согласиться с условиями доставки Hikari-Ultra' : 'Please agree to the Hikari-Ultra terms');
      return;
    }

    // Validate using OOP OrderModel validator
    const validation = OrderModel.validateCustomer(formData);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);
    audioEngine.playGunCock();

    try {
      const result = await createOrder(formData);
      if (result.success && result.orderId) {
        setCompletedOrderId(result.orderId);
      }
    } catch (error) {
      console.error('Checkout submission failure:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // If order was already placed successfully in this view:
  if (completedOrderId) {
    return (
      <div className="max-w-2xl mx-auto py-12 px-4 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center mx-auto text-emerald-400 bloody-glow">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <div>
          <span className="text-xs font-mono-code text-rose-400 uppercase tracking-widest">
            HIKARI-ULTRA DISPATCH
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl text-white mt-1">
            {lang === 'ru' ? 'ЗАКАЗ УСПЕШНО ОФОРМЛЕН!' : 'ORDER CONFIRMED!'}
          </h2>
          <p className="text-zinc-300 text-sm mt-2 max-w-md mx-auto">
            {lang === 'ru'
              ? `Ваш заказ #${completedOrderId} передан на упаковку. Детали и трек-номер отправлены на почту ${formData.email}.`
              : `Your order #${completedOrderId} is in preparation. Tracking details dispatched to ${formData.email}.`}
          </p>
        </div>

        <div className="bg-zinc-900/80 p-6 rounded-2xl border border-zinc-800 text-left space-y-3 font-mono-code text-xs text-zinc-300">
          <div className="flex justify-between border-b border-zinc-800 pb-2">
            <span className="text-zinc-500">{lang === 'ru' ? 'Получатель:' : 'Recipient:'}</span>
            <span className="text-white font-bold">{formData.fullName}</span>
          </div>
          <div className="flex justify-between border-b border-zinc-800 pb-2">
            <span className="text-zinc-500">{lang === 'ru' ? 'Адрес доставки:' : 'Shipping Address:'}</span>
            <span className="text-white">{formData.city}, {formData.address}</span>
          </div>
          <div className="flex justify-between border-b border-zinc-800 pb-2">
            <span className="text-zinc-500">{lang === 'ru' ? 'Метод оплаты:' : 'Payment:'}</span>
            <span className="text-rose-400 uppercase font-bold">{formData.paymentMethod}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">{lang === 'ru' ? 'Срок доставки:' : 'Est. Arrival:'}</span>
            <span className="text-emerald-400">4-7 business days</span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 pt-4">
          <button
            type="button"
            onClick={() => {
              setCompletedOrderId(null);
              setActiveTab('merch');
            }}
            className="px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-heading text-lg tracking-wider transition-colors cursor-pointer"
          >
            {lang === 'ru' ? 'ВЕРНУТЬСЯ В КАТАЛОГ' : 'BACK TO MERCH'}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('music')}
            className="px-6 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-heading text-lg tracking-wider transition-colors cursor-pointer"
          >
            {lang === 'ru' ? 'СЛУШАТЬ ТРЕКИ' : 'LISTEN TO TRACKS'}
          </button>
        </div>
      </div>
    );
  }

  // If cart is empty:
  if (cart.items.length === 0) {
    return (
      <div className="max-w-xl mx-auto py-16 px-4 text-center space-y-4">
        <ShoppingBag className="w-16 h-16 stroke-1 text-zinc-600 mx-auto" />
        <h2 className="font-heading text-3xl text-white">
          {lang === 'ru' ? 'КОРЗИНА ПУСТА' : 'YOUR CART IS EMPTY'}
        </h2>
        <p className="text-zinc-400 text-sm">
          {lang === 'ru'
            ? 'Для оформления заказа добавьте хотя бы один товар из каталога мерча.'
            : 'Add items from the merch catalog to proceed with checkout.'}
        </p>
        <button
          type="button"
          onClick={() => setActiveTab('merch')}
          className="mt-4 px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-heading text-lg tracking-wider transition-colors cursor-pointer"
        >
          {lang === 'ru' ? 'В КАТАЛОГ МЕРЧА' : 'EXPLORE MERCH'}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
        <div>
          <button
            type="button"
            onClick={() => setActiveTab('merch')}
            className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white mb-2 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'ru' ? 'Назад в каталог' : 'Back to Merch'}</span>
          </button>
          <h2 className="font-heading text-4xl text-white tracking-wider">
            {lang === 'ru' ? 'ОФОРМЛЕНИЕ ЗАКАЗА' : 'CHECKOUT & DISPATCH'}
          </h2>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono-code text-zinc-400 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-lg">
          <Lock className="w-3.5 h-3.5 text-emerald-400" />
          <span>256-BIT ENCRYPTED</span>
        </div>
      </div>

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form: Customer Details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800 space-y-4">
            <h3 className="font-heading text-xl text-white flex items-center gap-2">
              <Truck className="w-5 h-5 text-rose-500" />
              {lang === 'ru' ? '1. ДАННЫЕ ДОСТАВКИ' : '1. SHIPPING DESTINATION'}
            </h3>

            {/* Full Name */}
            <div>
              <label className="block text-xs font-mono-code text-zinc-400 mb-1">
                {lang === 'ru' ? 'ФИО Получателя *' : 'Full Name *'}
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder={lang === 'ru' ? 'Иван Иванов' : 'Junius Rogers'}
                className={`w-full bg-zinc-950 border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-600 ${
                  fieldErrors.fullName ? 'border-rose-500' : 'border-zinc-800'
                }`}
              />
              {fieldErrors.fullName && (
                <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1 font-mono-code">
                  <AlertCircle className="w-3 h-3" /> {fieldErrors.fullName}
                </p>
              )}
            </div>

            {/* Email & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono-code text-zinc-400 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="wardog@morgue.com"
                  className={`w-full bg-zinc-950 border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-600 ${
                    fieldErrors.email ? 'border-rose-500' : 'border-zinc-800'
                  }`}
                />
                {fieldErrors.email && (
                  <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1 font-mono-code">
                    <AlertCircle className="w-3 h-3" /> {fieldErrors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-mono-code text-zinc-400 mb-1">
                  {lang === 'ru' ? 'Телефон *' : 'Phone Number *'}
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+1 (555) 019-2834"
                  className={`w-full bg-zinc-950 border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-600 ${
                    fieldErrors.phone ? 'border-rose-500' : 'border-zinc-800'
                  }`}
                />
                {fieldErrors.phone && (
                  <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1 font-mono-code">
                    <AlertCircle className="w-3 h-3" /> {fieldErrors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Street Address */}
            <div>
              <label className="block text-xs font-mono-code text-zinc-400 mb-1">
                {lang === 'ru' ? 'Адрес доставки (Улица, дом, кв.) *' : 'Street Address *'}
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder={lang === 'ru' ? 'ул. Арбат, дом 15, кв. 42' : '33rd St & 8th Ave, Apt 4B'}
                className={`w-full bg-zinc-950 border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-600 ${
                  fieldErrors.address ? 'border-rose-500' : 'border-zinc-800'
                }`}
              />
              {fieldErrors.address && (
                <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1 font-mono-code">
                  <AlertCircle className="w-3 h-3" /> {fieldErrors.address}
                </p>
              )}
            </div>

            {/* City & Postal Code */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono-code text-zinc-400 mb-1">
                  {lang === 'ru' ? 'Город *' : 'City *'}
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder={lang === 'ru' ? 'Москва' : 'New York'}
                  className={`w-full bg-zinc-950 border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-600 ${
                    fieldErrors.city ? 'border-rose-500' : 'border-zinc-800'
                  }`}
                />
                {fieldErrors.city && (
                  <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1 font-mono-code">
                    <AlertCircle className="w-3 h-3" /> {fieldErrors.city}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-mono-code text-zinc-400 mb-1">
                  {lang === 'ru' ? 'Почтовый индекс *' : 'Postal / ZIP Code *'}
                </label>
                <input
                  type="text"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  placeholder="101000"
                  className={`w-full bg-zinc-950 border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-rose-600 ${
                    fieldErrors.postalCode ? 'border-rose-500' : 'border-zinc-800'
                  }`}
                />
                {fieldErrors.postalCode && (
                  <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1 font-mono-code">
                    <AlertCircle className="w-3 h-3" /> {fieldErrors.postalCode}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Payment Method Selection */}
          <div className="bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800 space-y-4">
            <h3 className="font-heading text-xl text-white flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-rose-500" />
              {lang === 'ru' ? '2. СПОСОБ ОПЛАТЫ' : '2. PAYMENT METHOD'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: 'card', label: lang === 'ru' ? 'Банковская карта' : 'Bank Card', icon: CreditCard },
                { id: 'crypto', label: 'Crypto (BTC/USDT)', icon: Coins },
                { id: 'cod', label: lang === 'ru' ? 'При получении' : 'Cash on Delivery', icon: Truck },
              ].map((pm) => {
                const Icon = pm.icon;
                const isSelected = formData.paymentMethod === pm.id;
                return (
                  <label
                    key={pm.id}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-rose-950/60 border-rose-500 bloody-glow text-white'
                        : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={pm.id}
                      checked={isSelected}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <Icon className="w-6 h-6 mb-1 text-rose-500" />
                    <span className="text-xs font-mono-code font-bold text-center">{pm.label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Terms Checkbox */}
          <div className="flex items-start gap-3 p-4 bg-zinc-900/40 rounded-xl border border-zinc-800">
            <input
              type="checkbox"
              id="agreeTerms"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              className="mt-1 w-4 h-4 rounded bg-zinc-950 border-zinc-700 text-rose-600 focus:ring-rose-500 cursor-pointer"
            />
            <label htmlFor="agreeTerms" className="text-xs text-zinc-400 cursor-pointer">
              {lang === 'ru'
                ? 'Я согласен с правилами международной доставки мерча Hikari-Ultra и подтверждаю, что указанные контактные данные верны.'
                : 'I accept Hikari-Ultra dispatch conditions and confirm the contact information provided is accurate.'}
            </label>
          </div>
        </div>

        {/* Right Sidebar: Order Summary */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-zinc-900/80 p-6 rounded-2xl border border-zinc-800 space-y-4 sticky top-24">
            <h3 className="font-heading text-xl text-white">
              {lang === 'ru' ? 'ВАШ ЗАКАЗ' : 'ORDER SUMMARY'} ({cart.getItemCount()})
            </h3>

            {/* Items list preview */}
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1 divide-y divide-zinc-800/60">
              {cart.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 pt-2">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-12 h-12 rounded object-cover border border-zinc-800"
                  />
                  <div className="min-w-0 flex-1 text-xs">
                    <p className="font-heading text-sm text-white truncate">
                      {item.product.name}
                    </p>
                    <p className="text-zinc-400 font-mono-code">
                      Qty: {item.quantity} {item.selectedSize ? `• ${item.selectedSize}` : ''}
                    </p>
                  </div>
                  <span className="text-xs font-mono-code text-white">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="space-y-2 pt-4 border-t border-zinc-800 text-xs font-mono-code text-zinc-400">
              <div className="flex justify-between">
                <span>{lang === 'ru' ? 'Товары:' : 'Subtotal:'}</span>
                <span className="text-zinc-200">${cart.getSubtotal().toFixed(2)}</span>
              </div>
              {cart.discountPercent > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Promo ({cart.promoCode}):</span>
                  <span>-${cart.getDiscountAmount().toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>{lang === 'ru' ? 'Доставка:' : 'Shipping:'}</span>
                <span className="text-zinc-200">${cart.getShipping().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-heading text-white pt-2 border-t border-zinc-800">
                <span>{lang === 'ru' ? 'ИТОГО К ОПЛАТЕ:' : 'TOTAL:'}</span>
                <span className="text-rose-500 text-2xl font-bold">
                  ${cart.getTotal().toFixed(2)}
                </span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-3.5 rounded-xl text-white font-heading text-xl tracking-wider transition-all cursor-pointer shadow-lg shadow-rose-950/60 ${
                isSubmitting
                  ? 'bg-zinc-700 text-zinc-400 cursor-wait'
                  : 'bg-rose-600 hover:bg-rose-500 hover:scale-102'
              }`}
            >
              {isSubmitting
                ? (lang === 'ru' ? 'ОБРАБОТКА ЗАКАЗА...' : 'DISPATCHING ORDER...')
                : (lang === 'ru' ? 'ПОДТВЕРДИТЬ И ОПЛАТИТЬ' : 'CONFIRM & PLACE ORDER')}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
